import { useState } from "react";
import viteLogo from "./assets/vite.svg";
import blueprintLogo from "/blueprint.svg";
import "./App.css";
import { Button, Classes, Code, H1 } from "@blueprintjs/core";
import { Flex } from "@blueprintjs/labs";

function App() {
    const [count, setCount] = useState(0);

    return (
        <>
            <Flex gap={6} justifyContent="center" padding={4}>
                <a href="https://vite.dev" target="_blank">
                    <img src={viteLogo} className="logo" alt="Vite logo" />
                </a>
                <a href="https://blueprintjs.com" target="_blank">
                    <img src={blueprintLogo} className="logo" alt="Blueprint logo" />
                </a>
            </Flex>
            <H1>Blueprint Vite Template</H1>
            <Flex flexDirection="column" alignItems="center" gap={4} padding={4}>
                <Button intent="primary" onClick={() => setCount(count => count + 1)}>
                    count is {count}
                </Button>
                <p>
                    Edit <Code>src/App.tsx</Code> and save to test HMR
                </p>
                <p className={Classes.TEXT_MUTED}>
                    Click on the Vite and React logos to learn more
                </p>
            </Flex>
        </>
    );
}

export default App;
