import React, { useState } from 'react';
import { COUNTRY_CALLING_CODES } from './country-calling-codes';

const inputClass = 'w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose-500';
const labelClass = 'text-sm font-medium text-slate-300';

const ContactDetailsFields: React.FC = () => {
  const [countryChoice, setCountryChoice] = useState('IN');
  const [otherCountry, setOtherCountry] = useState('');
  const [otherCallingCode, setOtherCallingCode] = useState('');
  const selectedCountry = COUNTRY_CALLING_CODES.find((country) => country.iso2 === countryChoice);
  const isOtherCountry = countryChoice === 'other';
  const callingCode = isOtherCountry
    ? otherCallingCode.trim().replace(/^\+?/, '+')
    : selectedCountry?.dialCode ?? '';
  const countryName = isOtherCountry ? otherCountry : selectedCountry?.name ?? '';

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <div className="space-y-2">
        <label className={labelClass}>Full Name</label>
        <div className="grid grid-cols-[minmax(92px,0.7fr)_minmax(0,1.6fr)] gap-2">
          <select name="title" required defaultValue="Mr." className={inputClass} aria-label="Title">
            <option value="Mr.">Mr.</option>
            <option value="Mrs.">Mrs.</option>
            <option value="Ms.">Ms.</option>
          </select>
          <input name="name" required type="text" autoComplete="name" className={inputClass} placeholder="John Doe" />
        </div>
      </div>
      <div className="space-y-2">
        <label className={labelClass}>Work Email</label>
        <input name="email" required type="email" autoComplete="email" className={inputClass} placeholder="john@company.com" />
      </div>
      <div className="space-y-2">
        <label className={labelClass}>Designation</label>
        <input name="designation" required type="text" autoComplete="organization-title" className={inputClass} placeholder="e.g. Project Manager" />
      </div>
      <div className="space-y-2">
        <label className={labelClass}>Country / calling code</label>
        <select
          name="country_choice"
          required
          value={countryChoice}
          onChange={(event) => setCountryChoice(event.target.value)}
          className={inputClass}
          aria-label="Country and calling code"
        >
          {COUNTRY_CALLING_CODES.map((country) => (
            <option key={country.iso2} value={country.iso2}>{country.name} ({country.dialCode})</option>
          ))}
          <option value="other">Other</option>
        </select>
        <input type="hidden" name="country_name" value={countryName} />
        <input type="hidden" name="country_code" value={callingCode} />
        {isOtherCountry && (
          <div className="grid grid-cols-2 gap-2">
            <input
              name="custom_country_name"
              required
              type="text"
              value={otherCountry}
              onChange={(event) => setOtherCountry(event.target.value)}
              className={inputClass}
              placeholder="Country name"
            />
            <input
              name="custom_country_code"
              required
              type="tel"
              value={otherCallingCode}
              onChange={(event) => setOtherCallingCode(event.target.value)}
              className={inputClass}
              placeholder="+ code"
              aria-label="Other country calling code"
            />
          </div>
        )}
        <label className={labelClass}>Country / calling code</label>
        <label className={labelClass}>Phone Number</label>
        <input name="phone" required type="tel" autoComplete="tel-national" className={inputClass} placeholder="Phone number" />
      </div>
    </div>
  );
};

export default ContactDetailsFields;
