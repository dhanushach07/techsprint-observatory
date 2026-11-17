'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  User,
  Shield,
  BadgeCheck,
  Building,
  KeyRound,
  LogOut,
  RefreshCw,
  History,
  CheckCircle2,
} from 'lucide-react';
import Navbar from '../../components/layout/Navbar';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Dropdown from '../../components/ui/Dropdown';
import Table from '../../components/ui/Table';
import { useUser } from '../../context/UserContext';

export default function ProfilePage() {
  const router = useRouter();
  const { user, isAuthenticated, logout, switchRole } = useUser();
  const [selectedRole, setSelectedRole] = useState(user?.role || 'Lead Security Analyst');
  const [roleMessage, setRoleMessage] = useState('');

  const roleOptions = [
    'Lead Security Analyst',
    'Incident Responder',
    'Security Auditor',
    'Junior Security Analyst',
    'System Administrator',
  ];

  const handleRoleChange = (e) => {
    const newRole = e.target.value;
    setSelectedRole(newRole);
    switchRole(newRole);
    setRoleMessage(`Clearance elevated to ${newRole}`);
    setTimeout(() => setRoleMessage(''), 3000);
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const auditEvents = [
    {
      timestamp: '14:08:44',
      action: 'PROCESS_INSPECT',
      target: 'Google Chrome (PID: 4201)',
      status: 'SUCCESS',
      clearance: 'L2_GRANTED',
    },
    {
      timestamp: '14:05:12',
      action: 'DAEMON_SAMPLE',
      target: 'Windows Kernel Core (C:\\Windows)',
      status: 'OPTIMAL',
      clearance: 'L0_KERNEL',
    },
    {
      timestamp: '13:58:30',
      action: 'CLEARANCE_PROVISION',
      target: user?.badgeId || 'SEC-8942',
      status: 'ACTIVE',
      clearance: 'SESSION_INIT',
    },
  ];

  const auditColumns = [
    { key: 'timestamp', label: 'Timestamp', className: 'w-28' },
    { key: 'action', label: 'Action Tag' },
    { key: 'target', label: 'Inspected Entity' },
    {
      key: 'status',
      label: 'Outcome',
      align: 'center',
      render: (val) => (
        <Badge variant={val === 'OPTIMAL' || val === 'SUCCESS' ? 'optimal' : 'system'} size="sm">
          {val}
        </Badge>
      ),
    },
    {
      key: 'clearance',
      label: 'Auth Scope',
      align: 'right',
      render: (val) => <span className="font-mono text-[10px] text-[#666666]">{val}</span>,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f4f6] text-[#111111]">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6 md:p-8 space-y-6">
        {/* Profile Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-[#111111] pb-4">
          <div>
            <div className="text-xs font-mono font-bold text-[#ff4d00] uppercase tracking-widest">
              Host Security Division
            </div>
            <h1 className="text-2xl font-black uppercase tracking-wide text-[#111111] mt-0.5">
              Analyst Profile &amp; Clearance
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/dashboard">
              <Button variant="secondary" size="sm">
                Return to Dashboard
              </Button>
            </Link>

            <Button variant="danger" size="sm" onClick={handleLogout} className="gap-1.5">
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </Button>
          </div>
        </div>

        {/* Analyst Identity Card */}
        <Card className="shadow-[6px_6px_0px_#111111]">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl border-2 border-[#111111] bg-[#111111] text-white flex items-center justify-center text-2xl shrink-0 shadow-[4px_4px_0px_#ff4d00]">
                🛡️
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-extrabold uppercase text-[#111111]">
                    {user?.name || 'Security Analyst'}
                  </h2>
                  <Badge variant="high" size="sm">
                    {user?.badgeId || 'SEC-8942'}
                  </Badge>
                </div>
                <p className="text-xs font-mono text-[#525866]">
                  {user?.email || 'analyst@cyber-ops.internal'}
                </p>
                <div className="text-[11px] font-mono text-[#666666]">
                  Department: <strong className="text-[#111111]">{user?.department || 'Threat Response'}</strong>
                </div>
              </div>
            </div>

            {/* Role Switcher Widget */}
            <div className="w-full md:w-64 space-y-2 border-t-2 md:border-t-0 md:border-l-2 border-[#111111] pt-4 md:pt-0 md:pl-6">
              <Dropdown
                label="Operational Role"
                options={roleOptions}
                value={selectedRole}
                onChange={handleRoleChange}
              />
              {roleMessage && (
                <p className="text-[10px] font-mono font-bold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> {roleMessage}
                </p>
              )}
            </div>
          </div>
        </Card>

        {/* Security Credentials & Clearance Tokens */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Card title="Clearance Tier" icon={Shield}>
            <div className="space-y-2 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-[#666666]">Local Socket Scope:</span>
                <span className="font-bold text-[#ff4d00]">127.0.0.1</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666666]">Process SIGTERM:</span>
                <span className="font-bold text-emerald-700">AUTHORIZED</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666666]">Kernel Sampling:</span>
                <span className="font-bold text-[#111111]">UNRESTRICTED</span>
              </div>
            </div>
          </Card>

          <Card title="Hardware Token" icon={KeyRound}>
            <div className="space-y-2 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-[#666666]">Hardware TPM:</span>
                <span className="font-bold text-emerald-700">ACTIVE v2.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666666]">Secure Boot:</span>
                <span className="font-bold text-emerald-700">ENABLED</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666666]">Session Token:</span>
                <span className="font-bold text-[#111111]">7F83...9069</span>
              </div>
            </div>
          </Card>

          <Card title="Active Station" icon={Building}>
            <div className="space-y-2 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-[#666666]">Workstation ID:</span>
                <span className="font-bold text-[#111111]">DESKTOP-SEC01</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666666]">OS Platform:</span>
                <span className="font-bold text-[#111111]">Win 11 x64</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666666]">Uptime:</span>
                <span className="font-bold text-[#ff4d00]">4d 12h 18m</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Analyst Session Audit Trail Table */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm uppercase tracking-wide text-[#111111] flex items-center gap-2">
              <History className="w-4 h-4 text-[#ff4d00]" /> Recent Security Audit Trail
            </h3>
            <Badge variant="neutral" size="sm">
              3 Operations Logged
            </Badge>
          </div>

          <Table
            columns={auditColumns}
            data={auditEvents}
            emptyMessage="No security operations recorded for this session."
          />
        </div>
      </main>
    </div>
  );
}

