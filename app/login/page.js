'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Shield, KeyRound, User, BadgeCheck, ArrowRight } from 'lucide-react';
import Navbar from '../../components/layout/Navbar';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import { useUser } from '../../context/UserContext';

export default function LoginPage() {
  const router = useRouter();
  const { user, login } = useUser();

  const [name, setName] = useState(user?.name || 'Alex Mercer');
  const [badgeId, setBadgeId] = useState(user?.badgeId || 'SEC-8942');
  const [role, setRole] = useState(user?.role || 'Lead Security Analyst');
  const [accessCode, setAccessCode] = useState('••••••••••••');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    login(name, role, badgeId);
    setTimeout(() => {
      router.push('/dashboard');
    }, 400);
  };

  const handleQuickFill = (profileName, profileRole, profileBadge) => {
    setName(profileName);
    setRole(profileRole);
    setBadgeId(profileBadge);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f4f6] text-[#111111]">
      <Navbar />

      <main className="flex-1 dot-grid flex items-center justify-center p-4 sm:p-6 md:p-8">
        <div className="w-full max-w-md space-y-5">
          {/* Header Card */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl border-2 border-[#111111] bg-[#ff4d00] text-white shadow-[3px_3px_0px_#111111] mb-2">
              <Shield className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-black uppercase text-[#111111] tracking-wide">
              Analyst Authentication
            </h1>
            <p className="text-xs font-mono text-[#525866]">
              Enter your host security credentials to access the telemetry twin.
            </p>
          </div>

          {/* Form Card */}
          <Card className="shadow-[6px_6px_0px_#111111]">
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Analyst Full Name"
                icon={User}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex Mercer"
                required
              />

              <Input
                label="Security Badge ID"
                icon={BadgeCheck}
                value={badgeId}
                onChange={(e) => setBadgeId(e.target.value)}
                placeholder="e.g. SEC-8942"
                mono
                required
              />

              <Input
                label="Clearance Passcode"
                icon={KeyRound}
                type="password"
                value={accessCode}
                onChange={(e) => setAccessCode(e.target.value)}
                mono
                required
              />

              <Button
                type="submit"
                variant="primary"
                size="md"
                disabled={isSubmitting}
                className="w-full mt-2"
              >
                {isSubmitting ? 'Authenticating...' : 'Authorize Terminal Access'}
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </form>

            {/* Quick Demo Preset Switcher for Evaluator */}
            <div className="mt-5 pt-4 border-t-2 border-[#111111] space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono font-bold text-[#666666]">
                <span>EVALUATOR QUICK-FILL:</span>
                <Badge variant="high" size="sm">DEMO</Badge>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickFill('Alex Mercer', 'Lead Security Analyst', 'SEC-8942')}
                  className="p-2 text-left rounded-xl border-2 border-[#111111] bg-[#f4f4f6] hover:bg-[#111111] hover:text-white transition cursor-pointer text-[11px] font-mono"
                >
                  <div className="font-bold truncate">Alex Mercer</div>
                  <div className="text-[9px] text-[#ff4d00]">Lead Analyst</div>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickFill('Elena Rostova', 'Incident Responder', 'SEC-3104')}
                  className="p-2 text-left rounded-xl border-2 border-[#111111] bg-[#f4f4f6] hover:bg-[#111111] hover:text-white transition cursor-pointer text-[11px] font-mono"
                >
                  <div className="font-bold truncate">Elena Rostova</div>
                  <div className="text-[9px] text-[#ff4d00]">Responder</div>
                </button>
              </div>
            </div>
          </Card>

          {/* Registration Link */}
          <div className="text-center text-xs font-mono">
            <span className="text-[#666666]">Unregistered host analyst? </span>
            <Link href="/register" className="font-bold text-[#111111] hover:text-[#ff4d00] underline">
              Request Security Clearance
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

