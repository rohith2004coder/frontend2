import React, { useState, FC, FormEvent, ChangeEvent } from 'react';
import { FiCreditCard } from 'react-icons/fi';

// Define types for form data
interface PersonalInfo {
    firstName: string; lastName: string; username: string; password: string;
    confirmPassword: string; age: string; gender: string; email: string;
    nationality: string; address: string; phoneNumber: string; pan: string;
    aadhaar: string; salarySlips: File | null;
}

interface EmploymentDetails {
    employmentType: 'salaried' | 'unemployed' | 'self-employed' | '';
    company: string; yearsOfExperience: string;
}

interface FinancialInfo {
    annualIncome: string; bankAccountDetails: string; existingLoanAmount: string;
}

// Define props to accept the onLogin function
interface AuthPageProps {
  onLogin: () => void;
}

const AuthPage: FC<AuthPageProps> = ({ onLogin }) => {
    const [isLogin, setIsLogin] = useState<boolean>(true);
    const [currentStep, setCurrentStep] = useState<number>(1);
    const [loginData, setLoginData] = useState({ username: '', password: '' });
    const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({
        firstName: '', lastName: '', username: '', password: '', confirmPassword: '', age: '',
        gender: '', email: '', nationality: 'Indian', address: '', phoneNumber: '',
        pan: '', aadhaar: '', salarySlips: null,
    });
    const [employmentDetails, setEmploymentDetails] = useState<EmploymentDetails>({
        employmentType: '', company: '', yearsOfExperience: '',
    });
    const [financialInfo, setFinancialInfo] = useState<FinancialInfo>({
        annualIncome: '', bankAccountDetails: '', existingLoanAmount: '',
    });
    const [errors, setErrors] = useState<any>({});

    const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        const formDataSetters = { 1: setPersonalInfo, 2: setEmploymentDetails, 3: setFinancialInfo };
        if (isLogin) {
            setLoginData(prev => ({ ...prev, [name]: value }));
        } else {
            formDataSetters[currentStep as keyof typeof formDataSetters](prev => ({ ...prev, [name]: value }));
        }
        setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            if (file.size > 5 * 1024 * 1024) { // 5MB limit
                 setErrors(prev => ({ ...prev, salarySlips: 'File size should not exceed 5MB' })); return;
            }
            if (!['application/pdf', 'image/jpeg', 'image/png'].includes(file.type)) {
                 setErrors(prev => ({ ...prev, salarySlips: 'Only PDF, JPG, and PNG files are allowed' })); return;
            }
            setPersonalInfo(prev => ({ ...prev, salarySlips: file }));
            setErrors(prev => ({ ...prev, salarySlips: '' }));
        }
    };

    const validateStep = (): boolean => {
        const newErrors: any = {};
        if (currentStep === 1) {
            if (!personalInfo.firstName) newErrors.firstName = 'First name is required.';
            if (!personalInfo.lastName) newErrors.lastName = 'Last name is required.';
            if (!personalInfo.username) newErrors.username = 'Username is required.';
            if (!personalInfo.password) newErrors.password = 'Password is required.';
            else if (personalInfo.password.length < 8) newErrors.password = 'Password must be at least 8 characters.';
            if (personalInfo.password !== personalInfo.confirmPassword) newErrors.confirmPassword = 'Passwords do not match.';
            if (!personalInfo.age || +personalInfo.age < 18) newErrors.age = 'Must be a valid age (18+).';
            if (!personalInfo.gender) newErrors.gender = 'Gender is required.';
            if (!/\S+@\S+\.\S+/.test(personalInfo.email)) newErrors.email = 'Email is invalid.';
            if (!/^\d{10}$/.test(personalInfo.phoneNumber)) newErrors.phoneNumber = 'Phone must be 10 digits.';
            if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(personalInfo.pan.toUpperCase())) newErrors.pan = 'Invalid PAN format.';
            if (!/^\d{12}$/.test(personalInfo.aadhaar)) newErrors.aadhaar = 'Aadhaar must be 12 digits.';
        } else if (currentStep === 2) {
            if (!employmentDetails.employmentType) newErrors.employmentType = 'Employment type is required.';
            if (['salaried', 'self-employed'].includes(employmentDetails.employmentType)) {
                if (!employmentDetails.company) newErrors.company = 'Company name is required.';
                if (!employmentDetails.yearsOfExperience) newErrors.yearsOfExperience = 'Years of experience required.';
            }
        } else if (currentStep === 3) {
            if (!financialInfo.annualIncome) newErrors.annualIncome = 'Annual income is required.';
            if (!financialInfo.bankAccountDetails) newErrors.bankAccountDetails = 'Bank account details are required.';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNextStep = () => validateStep() && setCurrentStep(prev => prev + 1);
    const handlePrevStep = () => setCurrentStep(prev => prev - 1);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (isLogin) {
            console.log('Login Data:', loginData);
            // On successful login, call the handler from App.tsx
            onLogin();
        } else {
            if (validateStep()) {
                console.log('Signup Data:', { personalInfo, employmentDetails, financialInfo });
                alert('Signup successful! Please log in.');
                setIsLogin(true);
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-4 font-sans">
            <div className="w-full max-w-4xl bg-gray-800 rounded-2xl shadow-lg flex flex-col md:flex-row overflow-hidden min-h-[80vh]">
                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-gradient-to-br from-gray-900 to-blue-900">
                    <h1 className="text-4xl font-bold mb-4 flex items-center"><FiCreditCard className="mr-3 text-blue-400"/>CreditPro</h1>
                    <p className="text-gray-300 text-lg">Manage your credit cards with ease and security. Unlock exclusive insights into your spending.</p>
                </div>
                <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto">
                    <div className="flex justify-center mb-6">
                        <button onClick={() => { setIsLogin(true); setErrors({}); }} className={`px-6 py-2 rounded-l-lg transition-colors duration-300 ${isLogin ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300'}`}>Login</button>
                        <button onClick={() => { setIsLogin(false); setErrors({}); setCurrentStep(1); }} className={`px-6 py-2 rounded-r-lg transition-colors duration-300 ${!isLogin ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300'}`}>Sign Up</button>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {isLogin ? (
                            <>
                                <InputField name="username" type="text" placeholder="Username" value={loginData.username} onChange={handleInputChange} />
                                <InputField name="password" type="password" placeholder="Password" value={loginData.password} onChange={handleInputChange} />
                                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-transform transform hover:scale-105">Login</button>
                            </>
                        ) : (
                            <>
                                <div className="w-full bg-gray-700 rounded-full h-2.5 mb-4">
                                    <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${(currentStep / 3) * 100}%`, transition: 'width 0.5s ease-in-out' }}></div>
                                </div>
                                {currentStep === 1 && <Step1Form data={personalInfo} onChange={handleInputChange} onFileChange={handleFileChange} errors={errors} />}
                                {currentStep === 2 && <Step2Form data={employmentDetails} onChange={handleInputChange} errors={errors} />}
                                {currentStep === 3 && <Step3Form data={financialInfo} onChange={handleInputChange} errors={errors} />}
                                <div className="flex justify-between mt-8">
                                    {currentStep > 1 && <button type="button" onClick={handlePrevStep} className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg">Back</button>}
                                    {currentStep < 3 && <button type="button" onClick={handleNextStep} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg ml-auto">Next</button>}
                                    {currentStep === 3 && <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg ml-auto">Submit</button>}
                                </div>
                            </>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
};

// --- Helper Components (No changes needed below this line) ---

const Step1Form: FC<{ data: PersonalInfo, onChange: any, onFileChange: any, errors: any }> = ({ data, onChange, onFileChange, errors }) => (
    <>
        <h3 className="text-xl font-semibold text-center text-gray-200 mb-6">Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField name="firstName" placeholder="First Name" value={data.firstName} onChange={onChange} error={errors.firstName} />
            <InputField name="lastName" placeholder="Last Name" value={data.lastName} onChange={onChange} error={errors.lastName} />
            <InputField name="username" placeholder="Username" value={data.username} onChange={onChange} error={errors.username} fullWidth />
            <InputField name="password" type="password" placeholder="Password" value={data.password} onChange={onChange} error={errors.password} />
            <InputField name="confirmPassword" type="password" placeholder="Confirm Password" value={data.confirmPassword} onChange={onChange} error={errors.confirmPassword} />
            <InputField name="age" type="number" placeholder="Age" value={data.age} onChange={onChange} error={errors.age} />
            <SelectField name="gender" value={data.gender} onChange={onChange} error={errors.gender} options={['', 'Male', 'Female', 'Other']} />
            <InputField name="email" type="email" placeholder="Email" value={data.email} onChange={onChange} error={errors.email} fullWidth />
            <InputField name="phoneNumber" type="tel" placeholder="Phone Number" value={data.phoneNumber} onChange={onChange} error={errors.phoneNumber} />
            <InputField name="nationality" placeholder="Nationality" value={data.nationality} onChange={onChange} error={errors.nationality} />
            <TextAreaField name="address" placeholder="Address" value={data.address} onChange={onChange} error={errors.address} />
            <InputField name="pan" placeholder="PAN Number" value={data.pan} onChange={onChange} error={errors.pan} />
            <InputField name="aadhaar" placeholder="Aadhaar Number" value={data.aadhaar} onChange={onChange} error={errors.aadhaar} />
            <FileInputField name="salarySlips" label="Upload Salary Slips" onChange={onFileChange} error={errors.salarySlips} file={data.salarySlips} />
        </div>
    </>
);

const Step2Form: FC<{ data: EmploymentDetails, onChange: any, errors: any }> = ({ data, onChange, errors }) => (
    <>
        <h3 className="text-xl font-semibold text-center text-gray-200 mb-6">Employment Details</h3>
        <div className="space-y-4">
            <SelectField name="employmentType" value={data.employmentType} onChange={onChange} error={errors.employmentType} options={[{ value: '', label: 'Select Employment Type' }, { value: 'salaried', label: 'Salaried' }, { value: 'unemployed', label: 'Unemployed' }, { value: 'self-employed', label: 'Self-employed' }]}/>
            {['salaried', 'self-employed'].includes(data.employmentType) && (
                <>
                    <InputField name="company" placeholder="Company Name" value={data.company} onChange={onChange} error={errors.company} />
                    <InputField name="yearsOfExperience" type="number" placeholder="Years of Experience" value={data.yearsOfExperience} onChange={onChange} error={errors.yearsOfExperience} />
                </>
            )}
        </div>
    </>
);

const Step3Form: FC<{ data: FinancialInfo, onChange: any, errors: any }> = ({ data, onChange, errors }) => (
    <>
        <h3 className="text-xl font-semibold text-center text-gray-200 mb-6">Financial Information</h3>
        <div className="space-y-4">
            <InputField name="annualIncome" type="number" placeholder="Annual Income (in INR)" value={data.annualIncome} onChange={onChange} error={errors.annualIncome} />
            <TextAreaField name="bankAccountDetails" placeholder="Bank Account Details (Bank, Account No, IFSC)" value={data.bankAccountDetails} onChange={onChange} error={errors.bankAccountDetails} />
            <InputField name="existingLoanAmount" type="number" placeholder="Existing Loan Amount (if any)" value={data.existingLoanAmount} onChange={onChange} error={errors.existingLoanAmount} />
        </div>
    </>
);

const InputField: FC<{ name: string; type?: string; placeholder: string; value: string; onChange: (e: ChangeEvent<HTMLInputElement>) => void; error?: string; fullWidth?: boolean }> = ({ name, type = 'text', placeholder, value, onChange, error, fullWidth }) => (
    <div className={fullWidth ? 'md:col-span-2' : ''}>
        <input name={name} type={type} placeholder={placeholder} value={value} onChange={onChange} className={`w-full p-3 bg-gray-700 rounded-lg border ${error ? 'border-red-500' : 'border-gray-600'} focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all`} />
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
);

const TextAreaField: FC<{ name: string; placeholder: string; value: string; onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void; error?: string; }> = ({ name, placeholder, value, onChange, error }) => (
    <div className="md:col-span-2">
        <textarea name={name} placeholder={placeholder} value={value} onChange={onChange} className={`w-full p-3 bg-gray-700 rounded-lg border ${error ? 'border-red-500' : 'border-gray-600'} focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all`} rows={3} />
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
);

const SelectField: FC<{ name: string; value: string; onChange: (e: ChangeEvent<HTMLSelectElement>) => void; error?: string; options: (string | {value: string, label: string})[] }> = ({ name, value, onChange, error, options }) => (
    <div>
        <select name={name} value={value} onChange={onChange} className={`w-full p-3 bg-gray-700 rounded-lg border ${error ? 'border-red-500' : 'border-gray-600'} focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all appearance-none`}>
            {options.map((opt, i) => typeof opt === 'string' ? <option key={i} value={opt.toLowerCase()} disabled={opt === ''}>{opt || 'Select Gender'}</option> : <option key={i} value={opt.value}>{opt.label}</option>)}
        </select>
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
);

const FileInputField: FC<{ name: string; label: string; onChange: (e: ChangeEvent<HTMLInputElement>) => void; error?: string; file: File | null; }> = ({ name, label, onChange, error, file }) => (
    <div className="md:col-span-2">
        <label className="block w-full cursor-pointer">
            <div className={`w-full p-3 bg-gray-700 rounded-lg border ${error ? 'border-red-500' : 'border-gray-600'} text-gray-400 text-center`}>{file ? `Selected: ${file.name}` : label}</div>
            <input name={name} type="file" onChange={onChange} className="hidden" accept=".pdf,.jpg,.jpeg,.png" />
        </label>
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
);

export default AuthPage;

