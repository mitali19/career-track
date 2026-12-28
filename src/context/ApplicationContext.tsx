import { createContext } from "react";
import type { Application } from "../types/application";
import type { ReactNode, Dispatch, SetStateAction } from "react";
import { useState, useEffect } from "react";
import {
  getApplications,
  addApplication,
  updateApplication,
  deleteApplication,
} from "../services/applicationService";

type ApplicationContextType = {
  applications: Application[];
  setApplications: Dispatch<SetStateAction<Application[]>>;
  createApplication: (application: Application) => Promise<void>;
  editApplication: (application: Application) => Promise<void>;
  removeApplication: (id: string) => Promise<void>;
};

type ProviderPropsType = {
  children: ReactNode;
};

const ApplicationContext = createContext<ApplicationContextType | null>(null);

const ApplicationProvider = ({ children }: ProviderPropsType) => {
  const [applications, setApplications] = useState<Application[]>([]);

  const createApplication = async (application: Application): Promise<void> => {
    const newApplication = await addApplication(application);
    setApplications((prevApplications) => [
      ...prevApplications,
      newApplication,
    ]);
  };

  useEffect(() => {
    getApplications().then((applications) => {
      setApplications(applications);
    });
  }, []);

  const editApplication = async (application: Application): Promise<void> => {
    const updatedApplication = await updateApplication(application);

    setApplications((prevApplications) =>
      prevApplications.map((application) => {
        if (application.id === updatedApplication.id) {
          return updatedApplication;
        }
        return application;
      }),
    );
  };

  const removeApplication = async (id: string): Promise<void> => {
    await deleteApplication(id);

    setApplications((prevApplications) =>
      prevApplications.filter((application) => application.id !== id),
    );
  };

  return (
    <ApplicationContext.Provider
      value={{
        applications,
        setApplications,
        createApplication,
        editApplication,
        removeApplication,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
};

export { ApplicationProvider };
export default ApplicationContext;
