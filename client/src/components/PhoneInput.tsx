import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ChevronDown, Check } from "lucide-react";
import { useState } from "react";

const COUNTRIES = [
  { code: "BR", name: "Brasil", dial: "+55", flag: "🇧🇷" },
  { code: "US", name: "USA", dial: "+1", flag: "🇺🇸" },
  { code: "PT", name: "Portugal", dial: "+351", flag: "🇵🇹" },
  { code: "AR", name: "Argentina", dial: "+54", flag: "🇦🇷" },
  { code: "UY", name: "Uruguay", dial: "+598", flag: "🇺🇾" },
  { code: "PY", name: "Paraguay", dial: "+595", flag: "🇵🇾" },
];

interface PhoneInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function PhoneInput({ value, onChange }: PhoneInputProps) {
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [phoneNumber, setPhoneNumber] = useState("");

  const formatPhone = (val: string) => {
    // Remove non-digits
    const digits = val.replace(/\D/g, "");
    
    if (selectedCountry.code === "BR") {
      // Format: (XX) 9XXXX-XXXX
      if (digits.length <= 2) return digits;
      if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
    }
    
    return digits;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    setPhoneNumber(formatted);
    onChange(`${selectedCountry.dial} ${formatted}`);
  };

  const handleCountrySelect = (country: typeof COUNTRIES[0]) => {
    setSelectedCountry(country);
    setPhoneNumber(""); // Reset phone on country change to avoid format issues
    onChange("");
  };

  return (
    <div className="flex gap-2">
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" className="w-[110px] justify-between px-3 h-12 bg-muted/30 border-border">
            <span className="flex items-center gap-2 text-base">
              <span className="text-xl">{selectedCountry.flag}</span>
              <span className="font-medium">{selectedCountry.dial}</span>
            </span>
            <ChevronDown className="h-4 w-4 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[200px] p-0" align="start">
          <div className="max-h-[300px] overflow-y-auto p-1">
            {COUNTRIES.map((country) => (
              <Button
                key={country.code}
                variant="ghost"
                className="w-full justify-start gap-3 px-3 py-6"
                onClick={() => handleCountrySelect(country)}
              >
                <span className="text-xl">{country.flag}</span>
                <div className="flex flex-col items-start text-sm">
                  <span className="font-medium">{country.name}</span>
                  <span className="text-muted-foreground text-xs">{country.dial}</span>
                </div>
                {selectedCountry.code === country.code && (
                  <Check className="ml-auto h-4 w-4 text-primary" />
                )}
              </Button>
            ))}
          </div>
        </PopoverContent>
      </Popover>

      <Input
        type="tel"
        placeholder={selectedCountry.code === "BR" ? "(11) 99999-9999" : "Phone number"}
        className="flex-1 h-12 text-base bg-muted/30 border-border focus:border-primary/50 transition-all font-medium"
        value={phoneNumber}
        onChange={handlePhoneChange}
        maxLength={selectedCountry.code === "BR" ? 15 : 20}
      />
    </div>
  );
}
