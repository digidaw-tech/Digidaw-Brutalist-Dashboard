import { Zap, Mail, Lock, ArrowRight } from 'lucide-react';
import { Button, Input, Card, Heading, Section } from 'digidaw-brutalist-ui';
import { Link } from 'react-router-dom';

export default function LoginPage() {
    return (
        <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="flex items-center justify-center gap-3 mb-8">
                    <div className="w-10 h-10 bg-brand-yellow flex items-center justify-center border-3 border-black">
                        <Zap className="text-black w-5 h-5" strokeWidth={3} />
                    </div>
                    <Heading level={1} className="text-2xl font-black uppercase tracking-tight">Digidaw</Heading>
                </div>

                <Card title="Login to Dashboard" className="!bg-white">
                    <Section className="!p-0 space-y-4">
                        <div className="space-y-1">
                            <Input
                                label="Email Address"
                                placeholder="alex@company.com"
                                icon={<Mail className="w-4 h-4 text-zinc-400" />}
                                iconPosition="left"
                            />
                        </div>

                        <div className="space-y-1">
                            <div className="flex justify-end pr-1">
                                <a href="#" className="text-[10px] font-black uppercase text-brand-yellow hover:underline">Forgot?</a>
                            </div>
                            <Input
                                label="Password"
                                type="password"
                                placeholder="••••••••"
                                icon={<Lock className="w-4 h-4 text-zinc-400" />}
                                iconPosition="left"
                            />
                        </div>

                        <div className="flex items-center gap-2 pt-2 pb-2">
                            <input type="checkbox" id="remember" className="w-4 h-4 border-2 border-black accent-brand-yellow" />
                            <label htmlFor="remember" className="text-xs font-bold uppercase cursor-pointer">Remember me</label>
                        </div>

                        <Button variant="primary" className="w-full py-4 mt-2">
                            Sign In Now <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>

                        <div className="text-center pt-4 border-t-2 border-zinc-100 mt-6">
                            <p className="text-[11px] font-black uppercase text-zinc-400">
                                Don't have an account?{' '}
                                <Link to="/register" className="text-black hover:text-brand-yellow underline decoration-2 underline-offset-2">
                                    Register Here
                                </Link>
                            </p>
                        </div>
                    </Section>
                </Card>
            </div>
        </div>
    );
}
