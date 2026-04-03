import { Save } from 'lucide-react';
import { useState } from 'react';
import { Alert, Input, Textarea, Switch, Button, Avatar, useTheme, Card, Heading, Section } from 'digidaw-brutalist-ui';

export default function SettingsPage() {
    const { theme, toggleTheme } = useTheme();
    const [showToast, setShowToast] = useState<'success' | 'deleted' | null>(null);

    const [emailNotif, setEmailNotif] = useState(true);
    const [pushNotif, setPushNotif] = useState(true);
    const [marketingNotif, setMarketingNotif] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setShowToast('success');
        setTimeout(() => setShowToast(null), 3000);
    };

    const handleDeleteAccount = () => {
        if (confirm('WARNING! This cannot be undone. Are you sure you want to permanently delete your account?')) {
            setShowToast('deleted');
            setTimeout(() => setShowToast(null), 3000);
        }
    };

    return (
        <>
            <div className="mb-6 flex justify-between items-end">
                <div>
                    <Heading level={1} className="text-2xl font-black uppercase tracking-tight">Settings</Heading>
                    <p className="text-[13px] text-zinc-400 font-semibold mt-0.5">Manage your account preferences.</p>
                </div>
                <Button variant="outline" size="sm" onClick={toggleTheme}>
                    Mode: {theme.toUpperCase()}
                </Button>
            </div>

            {showToast === 'success' && (
                <Alert variant="success" dismissable onDismiss={() => setShowToast(null)} className="mb-5 uppercase text-xs font-bold border-2 border-black !bg-brand-yellow !text-black shadow-[2px_2px_0px_0px_#000]">
                    Settings saved successfully!
                </Alert>
            )}
            {showToast === 'deleted' && (
                <Alert variant="danger" dismissable onDismiss={() => setShowToast(null)} className="mb-5 uppercase text-xs font-bold border-2 border-black !bg-red-500 !text-white shadow-[2px_2px_0px_0px_rgba(239,68,68,1)]">
                    Account scheduled for deletion.
                </Alert>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Profile */}
                <div className="lg:col-span-2 space-y-5">
                    <Card title="Profile Information" className="!bg-white">
                        <div className="p-1 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <Input label="First Name" defaultValue="Alex" />
                                <Input label="Last Name" defaultValue="Corp" />
                            </div>
                            <Input label="Email" defaultValue="alex@brutaldash.io" />
                            <Textarea label="Bio" defaultValue="Building brutalist experiences." className="resize-none" />
                            <Button type="submit" variant="primary" onClick={handleSubmit}>
                                <Save className="w-3.5 h-3.5 mr-2" strokeWidth={2.5} /> Save Changes
                            </Button>
                        </div>
                    </Card>

                    {/* Notification Preferences */}
                    <Section variant="white" className="!p-0 border-3 border-black shadow-[4px_4px_0px_0px_#000]">
                        <div className="px-5 py-4 border-b-2 border-zinc-100">
                            <Heading level={3} className="text-sm font-black uppercase tracking-tight">Notifications</Heading>
                        </div>
                        <div className="p-5 space-y-3">
                            <div className="flex items-center justify-between py-2 border-b border-zinc-50 last:border-0">
                                <div>
                                    <p className="text-sm font-bold">Email Notifications</p>
                                    <p className="text-[11px] text-zinc-400 font-medium">Receive updates via email</p>
                                </div>
                                <Switch checked={emailNotif} onChange={setEmailNotif} />
                            </div>
                            <div className="flex items-center justify-between py-2 border-b border-zinc-50 last:border-0">
                                <div>
                                    <p className="text-sm font-bold">Push Notifications</p>
                                    <p className="text-[11px] text-zinc-400 font-medium">Browser push alerts</p>
                                </div>
                                <Switch checked={pushNotif} onChange={setPushNotif} />
                            </div>
                            <div className="flex items-center justify-between py-2 border-b border-zinc-50 last:border-0">
                                <div>
                                    <p className="text-sm font-bold">Marketing Emails</p>
                                    <p className="text-[11px] text-zinc-400 font-medium">Product news and offers</p>
                                </div>
                                <Switch checked={marketingNotif} onChange={setMarketingNotif} />
                            </div>
                        </div>
                    </Section>
                </div>

                {/* Sidebar */}
                <div className="space-y-5">
                    <Card title="Avatar" className="!bg-white">
                        <div className="p-1 flex flex-col items-center gap-4">
                            <Avatar initials="A" size="xl" variant="yellow" />
                            <Button variant="outline" className="w-full">Upload Photo</Button>
                        </div>
                    </Card>

                    <div className="bg-white border-3 border-red-500 shadow-[4px_4px_0px_0px_rgba(239,68,68,1)]">
                        <div className="px-5 py-4 border-b-2 border-red-200 bg-red-50">
                            <Heading level={3} className="text-sm font-black uppercase tracking-tight text-red-600">Danger Zone</Heading>
                        </div>
                        <div className="p-5 space-y-4">
                            <p className="text-[12px] text-zinc-500 font-semibold leading-relaxed">
                                Once you delete your account, there is no going back.
                            </p>
                            <Button onClick={handleDeleteAccount} variant="danger" className="w-full">
                                Delete Account
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
