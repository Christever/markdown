import { useEffect, useRef, useState } from "react";
import "./App.css";
import Markdown from "marked-react";
export default function App() {
  // Variable
  const input = useRef();

  // State
  const [prev, setPrev] = useState("");

  // Function
  const updatePrevisualisation = () => {
    setPrev(input.current.value);
  };

  //
  useEffect(() => {
    input.current.focus();
    updatePrevisualisation();
  }, []);

  return (
    <div className="app">
      <div className="elements">
        {/* Markdown */}
        <div className="element">
          <textarea
            name=""
            id=""
            rows={30}
            ref={input}
            onChange={updatePrevisualisation}
            defaultValue="# `Prévisualisateur - Believemy`&#13;### Oh ! De la magie !&#13;En réalité, pas vraiment : ceci s'appelle du markdown, et ce projet réalisé entièrement avec React permet de le transformer en *HTML* !&#13;&#13;### Cas d'utilisation&#13;* *italique*&#13;* **gras**&#13;* `monospace`&#13;* ~~barré~~&#13;* # h1&#13;* ## h2&#13;* ### h3&#13;* #### etc&#13;[Believemy](https://believemy.com)"
          ></textarea>
        </div>

        {/* Previlisuateur */}
        <div className="element">
          <Markdown>{prev}</Markdown>
        </div>
      </div>
    </div>
  );
}
