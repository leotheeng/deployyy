import React, { createContext, useContext, useState, useCallback } from "react";
import { toast } from "sonner";
import { useAuth } from "./auth-context";

interface Contributor {
  id: string;
  name: string;
  amount: number;
  date: string;
}

interface DonationContextType {
  totalDonation: number;
  contributors: Contributor[];
  donate: (name: string, amount: number) => void;
  clearDonations: () => void;
}

const DonationContext = createContext<DonationContextType | null>(null);

export const useDonation = () => {
  const ctx = useContext(DonationContext);
  if (!ctx) throw new Error("useDonation must be used within DonationProvider");
  return ctx;
};

export const DonationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, setUser } = useAuth();
  const [totalDonation, setTotalDonation] = useState<number>(0);
  const [contributors, setContributors] = useState<Contributor[]>([]);

  const donate = useCallback((name: string, amount: number) => {
    setTotalDonation((prev) => prev + amount);
    
    // Update logged in user if applicable
    if (user && name === user.name) {
       setUser({
          ...user,
          totalDonated: user.totalDonated + amount,
          peopleHelped: user.peopleHelped + 1
       });
    }

    const newContributor: Contributor = {
      id: Math.random().toString(36).substring(7),
      name,
      amount,
      date: new Date().toLocaleString(),
    };
    setContributors((prev) => [newContributor, ...prev]);
    
    // Thank you popup
    toast.success(`Thank you, ${name}! Your $${amount} donation has been received.`, {
      description: "You are making a real difference in the community.",
      className: "rounded-3xl p-6 border-2 border-primary/20 shadow-elevated",
    });
  }, []);

  const clearDonations = useCallback(() => {
    setTotalDonation(0);
    setContributors([]);
  }, []);

  return (
    <DonationContext.Provider value={{ totalDonation, contributors, donate, clearDonations }}>
      {children}
    </DonationContext.Provider>
  );
};
