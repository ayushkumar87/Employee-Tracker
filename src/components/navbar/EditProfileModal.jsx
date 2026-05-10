import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, Camera, User, Mail, Phone, Building2, Briefcase,
  Link2, Lock, Eye, EyeOff,
  Plus, Check, AlertCircle, Save, Code2, Globe, AtSign,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useProfile } from '../../context/ProfileContext';

const DEPARTMENTS = ['Engineering', 'Design', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Product'];
const DESIGNATIONS = ['Intern', 'Junior Developer', 'Software Engineer', 'Senior Engineer', 'Lead Engineer', 'Manager', 'Director', 'VP'];

const InputField = ({ icon: Icon, label, type = 'text', value, onChange, placeholder, readOnly, rightEl }) => (
  <div className="space-y-1.5">
    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.15em]">{label}</label>
    <div className="relative group">
      {Icon && (
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-emerald-500 transition-colors">
          <Icon size={16} />
        </div>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        readOnly={readOnly}
        className={`w-full ${Icon ? 'pl-10' : 'pl-4'} ${rightEl ? 'pr-12' : 'pr-4'} py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-800 placeholder-gray-400
          focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:bg-white transition-all
          ${readOnly ? 'opacity-60 cursor-not-allowed' : ''}`}
      />
      {rightEl && <div className="absolute right-3.5 top-1/2 -translate-y-1/2">{rightEl}</div>}
    </div>
  </div>
);

const SelectField = ({ icon: Icon, label, value, onChange, options }) => (
  <div className="space-y-1.5">
    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.15em]">{label}</label>
    <div className="relative group">
      {Icon && (
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-emerald-500 transition-colors z-10">
          <Icon size={16} />
        </div>
      )}
      <select
        value={value}
        onChange={onChange}
        className={`w-full ${Icon ? 'pl-10' : 'pl-4'} pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-800
          focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:bg-white transition-all appearance-none`}
      >
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <ChevronRight size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 rotate-90 pointer-events-none" />
    </div>
  </div>
);

const TABS = ['Profile', 'Account', 'Social', 'Security'];

const EditProfileModal = ({ onClose }) => {
  const { user } = useAuth();
  const { profile, updateProfile } = useProfile();

  const [activeTab, setActiveTab] = useState('Profile');
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: profile.phone || '',
    department: profile.department || 'Engineering',
    designation: profile.designation || 'Software Engineer',
    bio: profile.bio || '',
    skills: profile.skills || [],
    linkedin: profile.socialLinks?.linkedin || '',
    github: profile.socialLinks?.github || '',
    twitter: profile.socialLinks?.twitter || '',
    avatar: profile.avatar || null,
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [avatarPreview, setAvatarPreview] = useState(profile.avatar || null);
  const [skillInput, setSkillInput] = useState('');
  const [showPw, setShowPw] = useState({ current: false, new: false, confirm: false });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const fileRef = useRef();

  const set = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }));

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { setErrors(p => ({ ...p, avatar: 'Image must be under 5MB' })); return; }
    const reader = new FileReader();
    reader.onload = (ev) => {
      setAvatarPreview(ev.target.result);
      setForm((p) => ({ ...p, avatar: ev.target.result }));
      setErrors(p => ({ ...p, avatar: null }));
    };
    reader.readAsDataURL(file);
  };

  const addSkill = () => {
    const s = skillInput.trim();
    if (!s || form.skills.includes(s)) return;
    setForm(p => ({ ...p, skills: [...p.skills, s] }));
    setSkillInput('');
  };

  const removeSkill = (s) => setForm(p => ({ ...p, skills: p.skills.filter(x => x !== s) }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (activeTab === 'Security') {
      if (form.newPassword && form.newPassword.length < 8) e.newPassword = 'Min 8 characters';
      if (form.newPassword !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;
    setSaving(true);
    await new Promise(r => setTimeout(r, 1200));
    updateProfile({
      phone: form.phone,
      department: form.department,
      designation: form.designation,
      bio: form.bio,
      skills: form.skills,
      avatar: form.avatar,
      socialLinks: { linkedin: form.linkedin, github: form.github, twitter: form.twitter },
    });
    // Also persist name to localStorage for login
    if (form.name && user?.email) {
      localStorage.setItem(`rewardai_name_${user.email.toLowerCase()}`, form.name.trim());
    }
    setSaving(false);
    setSaved(true);
    setTimeout(() => { setSaved(false); onClose(); }, 1200);
  };

  const initials = (form.name || user?.name || 'U').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

  return createPortal(
    <div className="fixed inset-0 z-[600] flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="absolute inset-0 bg-gray-900/70 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 24 }}
        transition={{ type: 'spring', stiffness: 340, damping: 28 }}
        className="relative z-10 bg-white w-full max-w-2xl rounded-[2rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 px-8 py-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 flex items-center justify-center">
              <User size={18} className="text-emerald-400" />
            </div>
            <div>
              <h2 className="text-white font-bold text-lg tracking-tight">Edit Profile</h2>
              <p className="text-gray-400 text-[11px]">Update your personal information</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl transition-all text-gray-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        {/* Avatar Upload Banner */}
        <div className="bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 px-8 py-6 flex items-center gap-6 shrink-0">
          <div className="relative group cursor-pointer" onClick={() => fileRef.current?.click()}>
            <div className="w-20 h-20 rounded-2xl border-4 border-white/30 shadow-xl overflow-hidden bg-gray-800 flex items-center justify-center">
              {avatarPreview
                ? <img src={avatarPreview} alt="Avatar" className="w-full h-full object-cover" />
                : <span className="text-2xl font-black text-white">{initials}</span>
              }
            </div>
            <div className="absolute inset-0 rounded-2xl bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera size={20} className="text-white" />
            </div>
            <div className="absolute -bottom-1.5 -right-1.5 w-7 h-7 bg-white rounded-xl flex items-center justify-center shadow-lg">
              <Camera size={13} className="text-emerald-600" />
            </div>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
          </div>
          <div>
            <p className="text-white font-bold text-lg">{form.name || 'Employee'}</p>
            <p className="text-emerald-100 text-sm">{form.designation} • {form.department}</p>
            <button onClick={() => fileRef.current?.click()} className="mt-2 text-[11px] font-bold text-white/80 hover:text-white underline underline-offset-2 transition-colors">
              Upload new photo
            </button>
            {errors.avatar && <p className="text-red-200 text-[11px] mt-1">{errors.avatar}</p>}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-100 bg-gray-50 px-8 shrink-0">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3.5 text-xs font-black uppercase tracking-widest transition-all border-b-2 -mb-px
                ${activeTab === tab ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Form Body */}
        <div className="overflow-y-auto flex-1 px-8 py-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.18 }}
              className="space-y-4"
            >
              {/* PROFILE TAB */}
              {activeTab === 'Profile' && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField
                      icon={User} label="Full Name"
                      value={form.name} onChange={set('name')} placeholder="Your full name"
                    />
                    {errors.name && <p className="text-red-500 text-[11px] col-span-2 -mt-2">{errors.name}</p>}
                    <SelectField icon={Building2} label="Department" value={form.department} onChange={set('department')} options={DEPARTMENTS} />
                    <SelectField icon={Briefcase} label="Designation" value={form.designation} onChange={set('designation')} options={DESIGNATIONS} />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.15em]">Bio / About</label>
                    <textarea
                      value={form.bio} onChange={set('bio')}
                      placeholder="Tell your team a bit about yourself..."
                      rows={3}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-800 placeholder-gray-400
                        focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:bg-white transition-all resize-none"
                    />
                  </div>
                  {/* Skills */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.15em]">Skills</label>
                    <div className="flex gap-2">
                      <input
                        type="text" value={skillInput} onChange={e => setSkillInput(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                        placeholder="Add a skill and press Enter"
                        className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                      />
                      <button onClick={addSkill} className="px-4 py-2.5 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-all">
                        <Plus size={16} />
                      </button>
                    </div>
                    {form.skills.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {form.skills.map(s => (
                          <span key={s} className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-bold border border-emerald-100">
                            {s}
                            <button onClick={() => removeSkill(s)} className="hover:text-red-500 transition-colors"><X size={11} /></button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* ACCOUNT TAB */}
              {activeTab === 'Account' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InputField icon={Mail} label="Work Email" value={form.email} readOnly placeholder="your@company.com" />
                  <InputField
                    icon={Phone} label="Phone Number"
                    value={form.phone} onChange={set('phone')} placeholder="+1 (555) 000-0000"
                  />
                </div>
              )}

              {/* SOCIAL TAB */}
              {activeTab === 'Social' && (
                <div className="space-y-4">
                  <InputField icon={Globe} label="LinkedIn URL" value={form.linkedin} onChange={set('linkedin')} placeholder="https://linkedin.com/in/yourname" />
                  <InputField icon={Code2} label="GitHub URL" value={form.github} onChange={set('github')} placeholder="https://github.com/yourname" />
                  <InputField icon={AtSign} label="Twitter / X URL" value={form.twitter} onChange={set('twitter')} placeholder="https://twitter.com/yourhandle" />
                </div>
              )}

              {/* SECURITY TAB */}
              {activeTab === 'Security' && (
                <div className="space-y-4">
                  <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl flex items-start gap-3">
                    <AlertCircle size={18} className="text-amber-500 shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-700 font-medium">Use a strong password with at least 8 characters, mixing letters, numbers and symbols.</p>
                  </div>
                  {[
                    { label: 'Current Password', key: 'current', value: form.currentPassword, onChange: set('currentPassword') },
                    { label: 'New Password', key: 'new', value: form.newPassword, onChange: set('newPassword'), error: errors.newPassword },
                    { label: 'Confirm New Password', key: 'confirm', value: form.confirmPassword, onChange: set('confirmPassword'), error: errors.confirmPassword },
                  ].map(({ label, key, value, onChange, error }) => (
                    <div key={key}>
                      <InputField
                        icon={Lock} label={label} type={showPw[key] ? 'text' : 'password'}
                        value={value} onChange={onChange} placeholder="••••••••"
                        rightEl={
                          <button type="button" onClick={() => setShowPw(p => ({ ...p, [key]: !p[key] }))} className="text-gray-400 hover:text-gray-700 transition-colors">
                            {showPw[key] ? <EyeOff size={15} /> : <Eye size={15} />}
                          </button>
                        }
                      />
                      {error && <p className="text-red-500 text-[11px] mt-1">{error}</p>}
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="px-8 py-5 border-t border-gray-100 flex items-center justify-between gap-4 bg-gray-50 shrink-0">
          <button onClick={onClose} className="px-6 py-2.5 text-sm font-bold text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded-xl transition-all">
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving || saved}
            className={`px-8 py-2.5 rounded-xl text-sm font-black text-white flex items-center gap-2 transition-all shadow-lg
              ${saved ? 'bg-emerald-500 shadow-emerald-500/30' : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-emerald-500/20'}
              disabled:opacity-70`}
          >
            {saving ? (
              <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</>
            ) : saved ? (
              <><Check size={16} /> Saved!</>
            ) : (
              <><Save size={16} /> Save Changes</>
            )}
          </button>
        </div>
      </motion.div>
    </div>,
    document.body
  );
};

export default EditProfileModal;
