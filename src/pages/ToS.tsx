import { useState } from "react";
import PoliticTerms from "../components/PoliticTerms";
import MentionsTerms from "../components/MentionsTerms";
import GeneralCondtionsTerms from "../components/GeneralCondtionsTerms";

function ToS() {
  const [activeTab, setActiveTab] = useState("cgu");

  const tabs = [
    { id: "cgu", label: "CGU", component: <GeneralCondtionsTerms /> },
    {
      id: "politic",
      label: "Politique de confidentialité",
      component: <PoliticTerms />
    },
    { id: "mentions", label: "Mentions légales", component: <MentionsTerms /> }
  ];

  const activeIndex = tabs.findIndex((tab) => tab.id === activeTab);

  return (
    <div className="flex size-full justify-center">
      <div className="flex h-full w-[90%] flex-col items-center">
        <div className="relative mt-5 flex h-12 w-full items-center overflow-hidden font-istok">
          <div
            className="absolute inset-y-0 left-0 w-1/3 rounded-t-lg bg-anthracite shadow-md transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
          />
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative z-10 flex w-1/3 items-center justify-center text-xs font-extrabold transition-colors duration-300 xs:text-sm md:text-base ${
                activeTab === tab.id ? "text-paper" : "text-anthracite"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="flex h-4/5 w-full justify-center overflow-y-auto border border-anthracite bg-paper">
          <div className="mt-[3%] flex w-[90%] flex-col font-istok">
            {tabs.find((tab) => tab.id === activeTab)?.component}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ToS;
