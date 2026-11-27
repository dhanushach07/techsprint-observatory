'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShieldCheck, User, Mail, Building, Briefcase, BadgePlus, ArrowRight } from 'lucide-react';
import Navbar from '../../components/layout/Navbar';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Dropdown from '../../components/ui/Dropdown';
import Button from '../../components/ui/Button';
import { useUser } from '../../context/UserContext';

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useUser();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('Threat Response Division');
  const [role, setRole] = useState('Junior Security Analyst');
  const [badgeId, setBadgeId] = useState('SEC-7420');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const departmentOptions = [
    'Threat Response Division',
    'Kernel Forensics & Auditing',
    'Host Telemetry Operations',
    'Infrastructure Perimeter Team',
  ];

  const roleOptions = [
    'Lead Security Analyst',
    'Incident Responder',
    'Security Auditor',
    'Junior Security Analyst',
    'System Administrator',
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    login(name || 'Field Analyst', role, badgeId);
    setTimeout(() => {
      router.push('/dashboard');
    }, 400);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f4f6] text-[#111111]">
      <Navbar />

      <main className="flex-1 dot-grid flex items-center justify-center p-4 sm:p-6 md:p-8">
        <div className="w-full max-w-lg space-y-5">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl border-2 border-[#111111] bg-[#111111] text-white shadow-[3px_3px_0px_#ff4d00] mb-2">
              <BadgePlus className="w-6 h-6 text-[#ff4d00]" />
            </div>
            <h1 className="text-2xl font-black uppercase text-[#111111] tracking-wide">
              Request Security Clearance
            </h1>
            <p className="text-xs font-mono text-[#525866]">
              Provision a new security analyst profile and hardware clearance token.
            </p>
          </div>

          {/* Form Card */}
          <Card className="shadow-[6px_6px_0px_#111111]">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Analyst Name"
                  icon={User}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. David Vance"
                  required
                />

                <Input
                  label="Generated Badge ID"
                  icon={ShieldCheck}
                  value={badgeId}
                  onChange={(e) => setBadgeId(e.target.value)}
                  mono
                  required
                />
              </div>

              <Input
                label="Enterprise Email"
                icon={Mail}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="analyst@cyber-ops.internal"
                mono
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Dropdown
                  label="Department"
                  options={departmentOptions}
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  required
                />

                <Dropdown
                  label="Operational Role"
                  options={roleOptions}
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  required
                />
              </div>

              <div className="p-3.5 rounded-xl border-2 border-[#111111] bg-[#f4f4f6] text-[11px] font-mono space-y-1">
                <div className="flex justify-between font-bold">
                  <span className="text-[#666666]">ACCESS TIER:</span>
                  <span className="text-[#ff4d00]">LOCAL 127.0.0.1 TELEMETRY</span>
                </div>
                <p className="text-[#666666]">
                  Clearance grants real-time stream inspection on local host daemons and process termination privileges.
                </p>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="md"
                disabled={isSubmitting}
                className="w-full mt-2"
              >
                {isSubmitting ? 'Provisioning...' : 'Provision Clearance & Launch'}
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </form>
          </Card>

          {/* Login Link */}
          <div className="text-center text-xs font-mono">
            <span className="text-[#666666]">Already have a clearance badge? </span>
            <Link href="/login" className="font-bold text-[#111111] hover:text-[#ff4d00] underline">
              Analyst Login
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
