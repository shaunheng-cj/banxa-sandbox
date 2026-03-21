'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Upload,
  Camera,
  CheckCircle2,
  AlertCircle,
  FileText,
  Shield,
  ChevronRight,
  Loader2,
} from 'lucide-react';
import type { KycTier } from '@/types/sandbox';
import { KYC_LIMITS } from '@/types/sandbox';

type StepId = 'personal' | 'document' | 'selfie' | 'address' | 'processing';

interface Step {
  id: StepId;
  title: string;
  subtitle: string;
}

function getSteps(tier: KycTier): Step[] {
  const steps: Step[] = [
    { id: 'personal', title: 'Personal Information', subtitle: 'Tell us about yourself' },
  ];
  if (tier === 'TIER_2' || tier === 'TIER_3') {
    steps.push({ id: 'document', title: 'Identity Document', subtitle: 'Upload a government-issued ID' });
    steps.push({ id: 'selfie', title: 'Selfie Check', subtitle: "We need to verify it's you" });
  }
  if (tier === 'TIER_3') {
    steps.push({ id: 'address', title: 'Proof of Address', subtitle: 'Confirm your residential address' });
  }
  steps.push({ id: 'processing', title: 'Verifying', subtitle: 'Checking your identity…' });
  return steps;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  kycTier: KycTier;
  onApprove: () => void;
}

export function SumsubKycModal({ isOpen, onClose, kycTier, onApprove }: Props) {
  const [stepIndex, setStepIndex] = useState(0);
  const [processingDone, setProcessingDone] = useState(false);

  // Personal info
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [dob, setDob] = useState('');
  const [country, setCountry] = useState('');

  // Document upload
  const [docType, setDocType] = useState('passport');
  const [docUploaded, setDocUploaded] = useState(false);

  // Selfie
  const [selfieDone, setSelfieDone] = useState(false);

  // Proof of address
  const [poaType, setPoaType] = useState('utility');
  const [poaUploaded, setPoaUploaded] = useState(false);

  const steps = getSteps(kycTier);
  const currentStep = steps[stepIndex];
  const contentSteps = steps.filter((s) => s.id !== 'processing');

  // Reset on open
  useEffect(() => {
    if (isOpen) {
      setStepIndex(0);
      setProcessingDone(false);
      setFirstName('');
      setLastName('');
      setDob('');
      setCountry('');
      setDocUploaded(false);
      setSelfieDone(false);
      setPoaUploaded(false);
    }
  }, [isOpen]);

  // Auto-complete processing step after 2 s
  useEffect(() => {
    if (currentStep?.id === 'processing') {
      const t = setTimeout(() => setProcessingDone(true), 2000);
      return () => clearTimeout(t);
    }
  }, [currentStep]);

  function canContinue() {
    switch (currentStep?.id) {
      case 'personal':   return !!firstName.trim() && !!lastName.trim() && !!dob && !!country;
      case 'document':   return docUploaded;
      case 'selfie':     return selfieDone;
      case 'address':    return poaUploaded;
      case 'processing': return processingDone;
      default:           return false;
    }
  }

  function handleContinue() {
    if (currentStep?.id === 'processing' && processingDone) {
      onApprove();
      onClose();
      return;
    }
    setStepIndex((i) => i + 1);
  }

  if (!isOpen) return null;

  const isProcessing = currentStep?.id === 'processing';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={!isProcessing ? onClose : undefined}
      />

      {/* Modal — intentionally white/light to mimic real Sumsub SDK appearance */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: 0.18 }}
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[440px] overflow-hidden"
      >
        {/* Sandbox badge */}
        <div className="absolute top-3 left-3 z-10 text-[9px] font-bold bg-amber-100 text-amber-700 border border-amber-200 rounded px-1.5 py-0.5">
          SANDBOX MOCK
        </div>

        {/* Header */}
        <div className="px-6 pt-8 pb-4 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-[#1675e0] rounded-md flex items-center justify-center">
                <Shield className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-[11px] text-gray-400 font-medium">Powered by Sumsub</span>
              <span className="text-[10px] text-gray-300">·</span>
              <span className="text-[10px] text-gray-400">
                {KYC_LIMITS[kycTier].label.replace('T', 'Tier ').replace('—', '—')}
              </span>
            </div>
            {!isProcessing && (
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <h2 className="text-gray-900 font-semibold text-base">{currentStep?.title}</h2>
          <p className="text-gray-500 text-sm mt-0.5">{currentStep?.subtitle}</p>

          {/* Progress bar — hidden on processing step */}
          {!isProcessing && (
            <div className="flex gap-1.5 mt-4">
              {contentSteps.map((s) => {
                const idx = steps.findIndex((x) => x.id === s.id);
                return (
                  <div
                    key={s.id}
                    className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                      idx <= stepIndex ? 'bg-[#1675e0]' : 'bg-gray-200'
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>

        {/* Step content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep?.id}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.15 }}
            className="px-6 py-5"
          >
            {/* ── Personal Info ── */}
            {currentStep?.id === 'personal' && (
              <div className="space-y-3.5">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-medium text-gray-600 block mb-1">First name</label>
                    <input
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#1675e0]/30 focus:border-[#1675e0]"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Jane"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-600 block mb-1">Last name</label>
                    <input
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#1675e0]/30 focus:border-[#1675e0]"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Smith"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Date of birth</label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#1675e0]/30 focus:border-[#1675e0]"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    max={new Date(Date.now() - 18 * 365.25 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Country of residence</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#1675e0]/30 focus:border-[#1675e0] bg-white"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                  >
                    <option value="">Select country…</option>
                    <option value="AU">Australia</option>
                    <option value="US">United States</option>
                    <option value="GB">United Kingdom</option>
                    <option value="CA">Canada</option>
                    <option value="SG">Singapore</option>
                    <option value="NZ">New Zealand</option>
                    <option value="BR">Brazil</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="bg-blue-50 rounded-lg p-3 flex gap-2 text-xs text-blue-700">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>Use realistic data in sandbox — basic name validations remain active.</span>
                </div>
              </div>
            )}

            {/* ── Document Upload ── */}
            {currentStep?.id === 'document' && (
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-2">Document type</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { value: 'passport', label: 'Passport' },
                      { value: 'driver', label: "Driver's License" },
                      { value: 'national', label: 'National ID' },
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setDocType(opt.value)}
                        className={`py-2 px-2 rounded-lg border text-xs font-medium transition-colors ${
                          docType === opt.value
                            ? 'border-[#1675e0] bg-blue-50 text-[#1675e0]'
                            : 'border-gray-200 text-gray-600 hover:border-gray-300'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {!docUploaded ? (
                  <button
                    type="button"
                    onClick={() => setDocUploaded(true)}
                    className="w-full border-2 border-dashed border-gray-200 rounded-xl py-8 flex flex-col items-center gap-2 hover:border-[#1675e0] hover:bg-blue-50/50 transition-colors group"
                  >
                    <Upload className="w-6 h-6 text-gray-300 group-hover:text-[#1675e0] transition-colors" />
                    <span className="text-sm text-gray-500 group-hover:text-[#1675e0] transition-colors">
                      Click to upload
                    </span>
                    <span className="text-xs text-gray-400">JPG, PNG or PDF · max 10 MB</span>
                  </button>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="border border-green-200 bg-green-50 rounded-xl py-4 flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-medium text-green-700">Document uploaded</span>
                  </motion.div>
                )}

                {docType === 'driver' && !docUploaded && (
                  <p className="text-xs text-gray-500 text-center">
                    Both front and back sides required for Driver&apos;s License.
                  </p>
                )}
              </div>
            )}

            {/* ── Selfie ── */}
            {currentStep?.id === 'selfie' && (
              <div className="flex flex-col items-center gap-4">
                {!selfieDone ? (
                  <>
                    <div className="w-36 h-36 rounded-full border-4 border-dashed border-gray-200 flex items-center justify-center bg-gray-50">
                      <Camera className="w-12 h-12 text-gray-200" />
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-700 font-medium">Position your face in the frame</p>
                      <p className="text-xs text-gray-400 mt-1">Ensure good lighting · no glasses or hat</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelfieDone(true)}
                      className="px-8 py-2.5 bg-[#1675e0] text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Take Selfie
                    </button>
                  </>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center gap-3"
                  >
                    <div className="w-36 h-36 rounded-full bg-green-50 border-4 border-green-300 flex items-center justify-center">
                      <CheckCircle2 className="w-12 h-12 text-green-500" />
                    </div>
                    <p className="text-sm font-semibold text-green-700">Selfie captured</p>
                  </motion.div>
                )}
              </div>
            )}

            {/* ── Proof of Address ── */}
            {currentStep?.id === 'address' && (
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-2">Document type</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { value: 'utility', label: 'Utility Bill' },
                      { value: 'bank', label: 'Bank Statement' },
                      { value: 'govt', label: 'Gov. Letter' },
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setPoaType(opt.value)}
                        className={`py-2 px-2 rounded-lg border text-xs font-medium transition-colors ${
                          poaType === opt.value
                            ? 'border-[#1675e0] bg-blue-50 text-[#1675e0]'
                            : 'border-gray-200 text-gray-600 hover:border-gray-300'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {!poaUploaded ? (
                  <button
                    type="button"
                    onClick={() => setPoaUploaded(true)}
                    className="w-full border-2 border-dashed border-gray-200 rounded-xl py-8 flex flex-col items-center gap-2 hover:border-[#1675e0] hover:bg-blue-50/50 transition-colors group"
                  >
                    <FileText className="w-6 h-6 text-gray-300 group-hover:text-[#1675e0] transition-colors" />
                    <span className="text-sm text-gray-500 group-hover:text-[#1675e0] transition-colors">
                      Click to upload
                    </span>
                    <span className="text-xs text-gray-400">Must be issued within the last 3 months</span>
                  </button>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="border border-green-200 bg-green-50 rounded-xl py-4 flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-medium text-green-700">Document uploaded</span>
                  </motion.div>
                )}
              </div>
            )}

            {/* ── Processing ── */}
            {currentStep?.id === 'processing' && !processingDone && (
              <div className="flex flex-col items-center gap-4 py-6">
                <Loader2 className="w-10 h-10 text-[#1675e0] animate-spin" />
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-800">Verifying your identity</p>
                  <p className="text-xs text-gray-500 mt-1">This usually takes a few seconds</p>
                </div>
              </div>
            )}

            {currentStep?.id === 'processing' && processingDone && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-4 py-4"
              >
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-gray-900">Verification Submitted</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Identity confirmed. Your order will now proceed.
                  </p>
                </div>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Footer */}
        <div className="px-6 pb-6">
          <button
            type="button"
            onClick={handleContinue}
            disabled={!canContinue()}
            className="w-full py-3 bg-[#1675e0] hover:bg-blue-700 disabled:bg-gray-200 disabled:text-gray-400 text-white font-semibold text-sm rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            {currentStep?.id === 'processing' ? (
              processingDone ? 'Continue to Order →' : 'Verifying…'
            ) : (
              <>
                Continue
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
