"use client";

import { useState } from "react";
import Lobby from "./Lobby";
import Shell from "./Shell";
import Setup from "./Setup";

export default function Home({
  name,
  startOpen = false,
}: {
  name: string;
  startOpen?: boolean;
}) {
  const [open, setOpen] = useState(startOpen);
  const [time, setTime] = useState(2);
  return (
    <Shell screen={open ? "setup" : "lobby"} onSetup={() => setOpen(true)}>
      <Lobby name={name} time={time} selectTime={setTime}>
        {open && (
          <Setup
            close={() => setOpen(false)}
            time={time}
            selectTime={setTime}
          />
        )}
      </Lobby>
    </Shell>
  );
}
