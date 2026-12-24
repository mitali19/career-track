import { createContext } from "react";
import type { Application } from "../types/application";
import type { ReactNode, Dispatch, SetStateAction } from "react";
import { useState } from "react";

type ApplicationContextType = {
  applications: Application[];
  setApplications: Dispatch<SetStateAction<Application[]>>;
};

type ProviderPropsType = {
  children: ReactNode;
};

const ApplicationContext = createContext<ApplicationContextType | null>(null);

const ApplicationProvider = ({ children }: ProviderPropsType) => {
  const [applications, setApplications] = useState<Application[]>([]);

  return (
    <ApplicationContext.Provider value={{ applications, setApplications }}>
      {children}
    </ApplicationContext.Provider>
  );
};

export { ApplicationProvider };
export default ApplicationContext;
