import { Zap, Mail, Lock, User, ArrowRight, Github } from 'lucide-react';
import { Button, Input, Card, Heading, Section } from 'digidaw-brutalist-ui';
import { Link } from 'react-router-dom';

export default function RegisterPage() {
    return (
        <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-4">
            <div className="w-full max-w-lg">
                <div className="flex items-center justify-center gap-3 mb-8">
                    <div className="w-10 h-10 bg-brand-yellow flex items-center justify-center border-3 border-black">
                        <Zap className="text-black w-5 h-5" strokeWidth={3} />
                    </div>
                    <Heading level={1} className="text-2xl font-black uppercase tracking-tight">Digidaw</Heading>
                </div>

                <Card title="Create New Account" className="!bg-white">
                    <Section className="!p-0 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                        <Input
                            label="Full Name"
                            placeholder="Alex Corp"
                            icon={<User className="w-4 h-4 text-zinc-400" />}
                            iconPosition="left"
                        />

                        <Input
                            label="Email Address"
                            placeholder="alex@corp.com"
                            icon={<Mail className="w-4 h-4 text-zinc-400" />}
                            iconPosition="left"
                        />

                        <Input
                            label="Password"
                            type="password"
                            placeholder="••••••••"
                            icon={<Lock className="w-4 h-4 text-zinc-400" />}
                            iconPosition="left"
                        />

                        <Input
                            label="Confirm Password"
                            type="password"
                            placeholder="••••••••"
                            icon={<Lock className="w-4 h-4 text-zinc-400" />}
                            iconPosition="left"
                        />

                        <div className="md:col-span-2 space-y-4 pt-4 border-t-2 border-zinc-100 mt-2">
                            <Button variant="primary" className="w-full py-4 font-black">
                                Get Started Now <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>

                            <div className="relative flex items-center justify-center py-2">
                                <hr className="w-full border-t-2 border-zinc-100" />
                                <span className="absolute bg-white px-4 text-[10px] font-black uppercase text-zinc-300">Or continue with</span>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <Button variant="outline" size="sm" className="w-full flex items-center justify-center">
                                    <Github className="w-4 h-4 mr-2" /> GitHub
                                </Button>
                                <Button variant="outline" size="sm" className="w-full flex items-center justify-center">
                                    <Mail className="w-4 h-4 mr-2" /> Google
                                </Button>
                            </div>
                        </div>

                        <div className="md:col-span-2 text-center pt-6 border-t-2 border-zinc-100 mt-2">
                            <p className="text-[11px] font-black uppercase text-zinc-400">
                                Already have account?{' '}
                                <Link to="/login" className="text-black hover:text-brand-yellow underline decoration-2 underline-offset-2">
                                    Login Instead
                                </Link>
                            </p>
                        </div>
                    </Section>
                </Card>
            </div>
        </div>
    );
}
