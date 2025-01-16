"use client";
// import "@/styles/tabs.css";

import useCss from "@/utils/useCss";
import { createContext, useContext, useState } from "react";

const TabsContext = createContext();

function TabsContainer({ children, className, trigger = "tab", defaultTab }) {
  const [activeTab, setActiveTab] = useState(defaultTab);
  const onActiveTab = (tab) => setActiveTab(tab);

  return <TabsContext.Provider value={{ activeTab, onActiveTab, trigger }}>
    <section className={useCss("TabsContainer", className)}>{children}</section>
  </TabsContext.Provider>
}

function TabsControl({ children, className, controlPosition }) {
  // position = ["left" | "center" | "right"];
  // left = left-[18px]
  // center = -[18px]
  // right = right-[18px]

  const position =
    controlPosition === "left"
      ? "left-[18px]"
      : controlPosition === "center"
        ? "left-[50%] -translate-x-[50%]"
        : controlPosition === "right"
          ? "right-[18px]"
          : "right-[18px]";

  return <div className={useCss(`TabsControl ${position}`, className)}>{children}</div>;
}

// function TabsButton({ children, className, tab }) {
//   const { activeTab, onActiveTab } = useContext(TabsContext);
// 
//   const active = activeTab === tab ? "active" : "";
// 
//   const handleClick = (event) => {
//     event.preventDefault();
//     onActiveTab(tab);
//   };
// 
//   return <a href={`#`} className={useCss(`TabsLink ${active}`, className)} onClick={handleClick}>
//     {children}
//   </a>
// }

function TabsNav({ children, className, tab, as = "a", onClick }) {
  const { activeTab, onActiveTab } = useContext(TabsContext);
  const active = activeTab === tab ? "active" : "";
  const Element = as;

  const handleClick = (event) => {
    event.preventDefault();
    onActiveTab(tab);
    
    onClick();
  };

  return <Element
    href={as === "a" ? "#" : undefined}
    className={useCss(`TabsLink ${active}`, className)}
    onClick={handleClick}
  >
    {children}
  </Element>
}

function TabsContent({ children, className, tab }) {
  const { activeTab } = useContext(TabsContext);

  return activeTab === tab ? <div className={useCss("TabsContent", className)}>{children}</div> : null;
}

export { TabsContainer, TabsControl, TabsContent, /* TabsButton, */ TabsNav };