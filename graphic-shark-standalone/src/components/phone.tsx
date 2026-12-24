import type { Message } from "@/content/program";
import { site } from "@/content/site";

export function PhoneThread({ thread }: { thread: Message[] }) {
  return (
    <div className="phone reveal">
      <div className="phone__screen">
        <p className="phone__title">Graphic Shark · 100%</p>
        <ol className="chat">
          {thread.map((message) => (
            <li className={`bubble bubble--${message.from}`} key={message.text}>
              <span className="sr">{message.from === "client" ? "Client: " : "Studio: "}</span>
              {message.text}
            </li>
          ))}
        </ol>
        <p className="phone__foot">Text · {site.phone}</p>
      </div>
    </div>
  );
}
