/* 3D chess board built with three.js.
   Exposes window.Chess3D.create(hostElement, options) -> { build, setColors,
   resize, render, reset }. Pieces are lathed from Staunton profiles. */
window.Chess3D = (function () {
  var T = THREE;

  function spline(pts) {
    var v = pts.map(function (p) {
      return new T.Vector2(p[0], p[1]);
    });
    return new T.SplineCurve(v).getPoints(70);
  }

  // profiles: [radius, height] in square units (square = 1)
  var PROFILE = {
    p: [
      [0.001, 0],
      [0.3, 0],
      [0.32, 0.045],
      [0.3, 0.1],
      [0.22, 0.14],
      [0.195, 0.17],
      [0.235, 0.21],
      [0.2, 0.26],
      [0.135, 0.4],
      [0.125, 0.49],
      [0.175, 0.53],
      [0.185, 0.565],
      [0.145, 0.6],
      [0.125, 0.635],
      [0.185, 0.7],
      [0.205, 0.78],
      [0.165, 0.86],
      [0.085, 0.915],
      [0.001, 0.935],
    ],
    r: [
      [0.001, 0],
      [0.34, 0],
      [0.355, 0.05],
      [0.335, 0.115],
      [0.25, 0.16],
      [0.225, 0.2],
      [0.215, 0.6],
      [0.235, 0.68],
      [0.3, 0.73],
      [0.315, 0.79],
      [0.3, 0.83],
      [0.315, 0.86],
      [0.315, 0.95],
      [0.26, 0.95],
      [0.255, 0.9],
      [0.001, 0.9],
    ],
    b: [
      [0.001, 0],
      [0.33, 0],
      [0.35, 0.05],
      [0.325, 0.11],
      [0.235, 0.155],
      [0.21, 0.195],
      [0.26, 0.245],
      [0.23, 0.3],
      [0.145, 0.5],
      [0.135, 0.6],
      [0.195, 0.645],
      [0.205, 0.68],
      [0.15, 0.715],
      [0.195, 0.78],
      [0.225, 0.86],
      [0.195, 0.98],
      [0.135, 1.07],
      [0.07, 1.12],
      [0.085, 1.16],
      [0.075, 1.215],
      [0.001, 1.235],
    ],
    n: [
      [0.001, 0],
      [0.34, 0],
      [0.36, 0.05],
      [0.335, 0.115],
      [0.24, 0.16],
      [0.215, 0.205],
      [0.26, 0.25],
      [0.235, 0.31],
      [0.205, 0.44],
      [0.195, 0.52],
      [0.001, 0.53],
    ],
    q: [
      [0.001, 0],
      [0.37, 0],
      [0.39, 0.055],
      [0.365, 0.125],
      [0.265, 0.175],
      [0.235, 0.225],
      [0.285, 0.275],
      [0.25, 0.335],
      [0.165, 0.6],
      [0.155, 0.72],
      [0.225, 0.775],
      [0.235, 0.815],
      [0.175, 0.85],
      [0.235, 0.93],
      [0.285, 1.03],
      [0.275, 1.1],
      [0.205, 1.15],
      [0.235, 1.19],
      [0.225, 1.235],
      [0.001, 1.255],
    ],
    k: [
      [0.001, 0],
      [0.38, 0],
      [0.4, 0.055],
      [0.375, 0.13],
      [0.275, 0.18],
      [0.245, 0.23],
      [0.295, 0.285],
      [0.26, 0.345],
      [0.17, 0.62],
      [0.16, 0.75],
      [0.23, 0.805],
      [0.24, 0.845],
      [0.18, 0.885],
      [0.245, 0.975],
      [0.285, 1.08],
      [0.265, 1.155],
      [0.2, 1.2],
      [0.215, 1.25],
      [0.001, 1.265],
    ],
  };

  function lathe(type) {
    var g = new T.LatheGeometry(spline(PROFILE[type]), 64);
    g.computeVertexNormals();
    return g;
  }

  // Staunton-style knight head, extruded
  function knightHead() {
    var s = new T.Shape();
    s.moveTo(-0.26, 0.0);
    s.bezierCurveTo(-0.34, 0.28, -0.33, 0.58, -0.2, 0.76);
    s.lineTo(-0.12, 0.86);
    s.lineTo(-0.17, 1.06);
    s.lineTo(-0.02, 0.88);
    s.lineTo(0.04, 1.02);
    s.lineTo(0.09, 0.86);
    s.bezierCurveTo(0.25, 0.84, 0.41, 0.76, 0.53, 0.62);
    s.bezierCurveTo(0.61, 0.53, 0.61, 0.45, 0.53, 0.41);
    s.lineTo(0.36, 0.45);
    s.lineTo(0.33, 0.37);
    s.lineTo(0.24, 0.4);
    s.bezierCurveTo(0.21, 0.31, 0.19, 0.22, 0.18, 0.12);
    s.lineTo(0.25, 0.0);
    s.closePath();
    var g = new T.ExtrudeGeometry(s, {
      depth: 0.3,
      bevelEnabled: true,
      bevelSize: 0.022,
      bevelThickness: 0.03,
      bevelSegments: 5,
      curveSegments: 34,
    });
    g.center();
    g.computeVertexNormals();
    return g;
  }

  function boardTexture(light, dark) {
    var c = document.createElement("canvas");
    c.width = c.height = 1024;
    var x = c.getContext("2d");
    for (var i = 0; i < 8; i++)
      for (var j = 0; j < 8; j++) {
        x.fillStyle = (i + j) % 2 === 0 ? light : dark;
        x.fillRect(j * 128, i * 128, 128, 128);
      }
    var t = new T.CanvasTexture(c);
    t.anisotropy = 8;
    t.encoding = T.sRGBEncoding;
    return t;
  }

  function create(host, opt) {
    opt = opt || {};
    var W = host.clientWidth || 360,
      H = host.clientHeight || 300;
    var renderer = new T.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
    });
    renderer.setPixelRatio(2);
    renderer.setSize(W, H, false);
    renderer.outputEncoding = T.sRGBEncoding;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.92;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block;border-radius:16px";
    renderer.domElement.setAttribute("data-c3d", "1");
    host.appendChild(renderer.domElement);

    var scene = new T.Scene();
    var camera = new T.PerspectiveCamera(30, W / H, 0.5, 100);
    var yaw = opt.yaw || 0,
      pitch = opt.pitch || 0.58,
      dist = opt.dist || 15.2;
    function place() {
      var a = camera.aspect || 1.3;
      var d2 = dist * (a < 1.35 ? 1.35 / a : 1);
      camera.position.set(
        Math.sin(yaw) * Math.cos(pitch) * d2,
        Math.sin(pitch) * d2,
        Math.cos(yaw) * Math.cos(pitch) * d2,
      );
      camera.lookAt(0, -0.15, 0);
    }
    place();

    scene.add(new T.HemisphereLight(0x9fb4e8, 0x090820, 0.22));
    var key = new T.DirectionalLight(0xfff6ea, 1.55);
    key.position.set(-6.5, 12, 7.5);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    var d = 9;
    key.shadow.camera.left = -d;
    key.shadow.camera.right = d;
    key.shadow.camera.top = d;
    key.shadow.camera.bottom = -d;
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 40;
    key.shadow.bias = -0.0012;
    key.shadow.radius = 3;
    scene.add(key);
    var rim = new T.DirectionalLight(0x7fa6ff, 0.55);
    rim.position.set(7, 6, -8);
    scene.add(rim);
    var fill = new T.DirectionalLight(0xffb49a, 0.28);
    fill.position.set(6, 3.5, 6);
    scene.add(fill);

    var root = new T.Group();
    scene.add(root);

    // plinth + frame
    var plinthMat = new T.MeshStandardMaterial({
      color: 0x1b2448,
      roughness: 0.55,
      metalness: 0.15,
    });
    var plinth = new T.Mesh(new T.BoxGeometry(9.5, 0.62, 9.5), plinthMat);
    plinth.position.y = -0.31;
    plinth.receiveShadow = true;
    root.add(plinth);
    var frameMat = new T.MeshStandardMaterial({ color: 0x2b3a6e, roughness: 0.4, metalness: 0.3 });
    var frame = new T.Mesh(new T.BoxGeometry(8.9, 0.14, 8.9), frameMat);
    frame.position.y = 0.03;
    frame.receiveShadow = true;
    root.add(frame);

    var sqMat = new T.MeshStandardMaterial({
      map: boardTexture("#EBF0FC", "#4771D6"),
      roughness: 0.42,
      metalness: 0.05,
    });
    var squares = new T.Mesh(new T.PlaneGeometry(8, 8), sqMat);
    squares.rotation.x = -Math.PI / 2;
    squares.position.y = 0.105;
    squares.receiveShadow = true;
    root.add(squares);

    var GEO = {
      p: lathe("p"),
      r: lathe("r"),
      b: lathe("b"),
      q: lathe("q"),
      k: lathe("k"),
      nBase: lathe("n"),
      nHead: knightHead(),
      crossV: new T.BoxGeometry(0.075, 0.26, 0.075),
      crossH: new T.BoxGeometry(0.21, 0.075, 0.075),
      bead: new T.SphereGeometry(0.052, 20, 14),
      crenel: new T.BoxGeometry(0.115, 0.1, 0.1),
    };

    var matW = new T.MeshPhysicalMaterial({
      color: 0xf6f3ec,
      roughness: 0.34,
      metalness: 0.02,
      clearcoat: 0.55,
      clearcoatRoughness: 0.3,
    });
    var matB = new T.MeshPhysicalMaterial({
      color: 0x232a52,
      roughness: 0.3,
      metalness: 0.06,
      clearcoat: 0.6,
      clearcoatRoughness: 0.28,
    });

    var pieces = new T.Group();
    root.add(pieces);

    function addMesh(geo, mat, file, rank, scale, rotY) {
      var m = new T.Mesh(geo, mat);
      m.castShadow = true;
      m.receiveShadow = true;
      m.position.set(file - 3.5, 0.115, 3.5 - rank);
      m.scale.setScalar(1.1);
      if (scale) m.scale.setScalar(scale * 1.1);
      if (rotY) m.rotation.y = rotY;
      pieces.add(m);
      return m;
    }

    function build(pos) {
      while (pieces.children.length) pieces.remove(pieces.children[0]);
      for (var r = 0; r < 8; r++)
        for (var f = 0; f < 8; f++) {
          var ch = pos[r][f];
          if (ch === ".") continue;
          var white = ch === ch.toUpperCase(),
            t = ch.toLowerCase();
          var mat = white ? matW : matB;
          var rank = 7 - r; // row 0 is rank 8 (far side)
          if (t === "n") {
            addMesh(GEO.nBase, mat, f, rank);
            var head = addMesh(GEO.nHead, mat, f, rank);
            head.scale.setScalar(0.72 * 1.1);
            head.position.y = 0.115 + (0.4 + (1.06 * 0.72) / 2) * 1.1;
            head.position.x -= 0.03;
            head.rotation.y = white ? 0 : Math.PI;
          } else {
            addMesh(GEO[t], mat, f, rank);
            if (t === "k") {
              var v = addMesh(GEO.crossV, mat, f, rank);
              v.position.y = 0.115 + (1.265 + 0.1) * 1.1;
              var hh = addMesh(GEO.crossH, mat, f, rank);
              hh.position.y = 0.115 + (1.265 + 0.115) * 1.1;
              if (!white) {
                v.rotation.y = hh.rotation.y = 0;
              }
            }
            if (t === "q") {
              for (var a = 0; a < 7; a++) {
                var ball = addMesh(GEO.bead, mat, f, rank);
                ball.position.x += Math.cos((a / 7) * Math.PI * 2) * 0.165 * 1.1;
                ball.position.z += Math.sin((a / 7) * Math.PI * 2) * 0.165 * 1.1;
                ball.position.y = 0.115 + 1.255 * 1.1;
              }
              var top = addMesh(GEO.bead, mat, f, rank);
              top.position.y = 0.115 + 1.3 * 1.1;
              top.scale.setScalar(1.25);
            }
            if (t === "r") {
              for (var cb = 0; cb < 6; cb++) {
                var nb = addMesh(GEO.crenel, mat, f, rank);
                nb.position.x += Math.cos((cb / 6) * Math.PI * 2) * 0.235 * 1.1;
                nb.position.z += Math.sin((cb / 6) * Math.PI * 2) * 0.235 * 1.1;
                nb.position.y = 0.115 + 0.985 * 1.1;
                nb.rotation.y = (-cb / 6) * Math.PI * 2;
              }
            }
            if (t === "b") {
              var fin = addMesh(GEO.bead, mat, f, rank);
              fin.position.y = 0.115 + 1.26 * 1.1;
              fin.scale.setScalar(1.1);
            }
          }
        }
    }

    function sc(mat, hex) {
      mat.color.set(hex);
      mat.color.convertSRGBToLinear();
    }
    function setColors(c) {
      if (c.w) sc(matW, c.w[0]);
      if (c.b) sc(matB, c.b[0]);
      if (c.board) {
        sqMat.map.dispose();
        sqMat.map = boardTexture(c.board[0], c.board[1]);
        sqMat.needsUpdate = true;
        sc(plinthMat, c.plinth || "#141b38");
        sc(frameMat, c.frame || "#243057");
      }
    }

    function resize() {
      var w = host.clientWidth,
        h = host.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      place();
      render();
    }
    function render() {
      renderer.render(scene, camera);
    }

    // gentle drag to orbit
    var down = false,
      lx = 0,
      ly = 0;
    renderer.domElement.style.cursor = "grab";
    renderer.domElement.addEventListener("pointerdown", function (e) {
      down = true;
      lx = e.clientX;
      ly = e.clientY;
      renderer.domElement.style.cursor = "grabbing";
      e.preventDefault();
    });
    window.addEventListener("pointerup", function () {
      down = false;
      renderer.domElement.style.cursor = "grab";
    });
    window.addEventListener("pointermove", function (e) {
      if (!down) return;
      yaw -= (e.clientX - lx) * 0.006;
      pitch = Math.max(0.28, Math.min(1.15, pitch + (e.clientY - ly) * 0.004));
      lx = e.clientX;
      ly = e.clientY;
      place();
      render();
    });

    var api = {
      build: function (pos) {
        build(pos);
        render();
      },
      setColors: function (c) {
        setColors(c);
        render();
      },
      resize: resize,
      render: render,
      reset: function () {
        yaw = opt.yaw || 0;
        pitch = opt.pitch || 0.6;
        place();
        render();
      },
      canvas: renderer.domElement,
    };
    return api;
  }

  // replace live canvases with static images (used for PDF / screenshot export)
  window.__freeze3D = function () {
    document.querySelectorAll("canvas[data-c3d]").forEach(function (c) {
      var img = new Image();
      img.src = c.toDataURL("image/png");
      img.style.cssText = c.style.cssText;
      img.setAttribute("data-frozen", "1");
      c.parentNode.insertBefore(img, c);
      c.style.display = "none";
    });
    return true;
  };

  return { create: create };
})();
