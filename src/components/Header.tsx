import { Moon, Sun, LogOut, Home, Droplet, ShoppingCart, BarChart, Settings, Users, Icon, Map, UsersIcon } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

import { Button } from "@/components/ui/button";

interface UserAvatarProps {
    name: string;
    initials: string;
}

const UserAvatar = ({ name, initials }: UserAvatarProps) => (
    <div title={name} className="relative inline-flex items-center justify-center w-10 h-10 overflow-hidden bg-gray-100 rounded-full dark:bg-gray-700 cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all">
        <span className="font-medium text-gray-600 dark:text-gray-300">{initials}</span>
    </div>
);

interface ThemeToggleProps {
    theme: string;
    setTheme: (theme: string) => void;
}

const ThemeToggle = ({ theme, setTheme }: ThemeToggleProps) => {
    const isDark = theme === 'dark';
    const toggleTheme = () => {
        const newTheme = isDark ? 'light' : 'dark';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
    };

    return (
        <Button onClick={toggleTheme} variant="ghost" className="w-10 h-10 p-0">
            {isDark ? (
                <Sun className="w-5 h-5 text-yellow-300" />
            ) : (
                <Moon className="w-5 h-5 text-gray-700" />
            )}
            <span className="sr-only">Toggle theme</span>
        </Button>
    );
};

interface NavItemProps {
    href: string;
    label: string;
    active?: boolean;
    icon?: any; // The icon is passed as a Lucide component function
}

const NavItem = ({ href, active = false, icon: Icon, label }: NavItemProps) => {
    return (
        <Link
            to={href}
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${active
                ? "bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400"
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-50 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-800"
                }`}
        >
            {/* FIX: Render the icon component using JSX with a fixed size */}
            {Icon && <Icon className="w-4 h-4" />}
            {label}
        </Link>
    );
};

export const Header = ({ setTheme, theme }: { setTheme: (theme: string) => void, theme: string }) => {
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path;

    // Mock user data
    const user = {
        name: "J. Doe",
        initials: "JD",
        email: "jane.doe@utility.com"
    };

    const tabs = [
        {
            label: "Dashboard",
            href: "/",
            icon: Home
        },
        {
            label: "Zones",
            href: "/zones",
            icon: Map
        },
        {
            label: "Meters",
            href: "/meters",
            icon: Droplet
        },
        {
            label: "Customers",
            href: "/customers",
            icon: Users
        },
        {
            label: "Sales",
            href: "/sales",
            icon: ShoppingCart
        },
        {
            label: "Teams",
            href: "/teams",
            icon: UsersIcon
        },
        {
            label: "Reports",
            href: "/reports",
            icon: BarChart
        },
        {
            label: "Settings",
            href: "/settings",
            icon: Settings
        }
    ];

    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo Section */}
                <div className="flex items-center gap-8">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">W</span>
                        </div>
                        <span className="text-xl font-bold text-blue-600">
                            Wabberflow
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-1">
                        {tabs.map((tab) => (
                            <NavItem
                                key={tab.label}
                                href={tab.href}
                                icon={tab.icon}
                                label={tab.label}
                                active={isActive(tab.href)} />
                        ))}
                    </nav>
                </div>

                {/* Right Side: User Menu & Actions */}
                <div className="flex items-center space-x-2">
                    <ThemeToggle theme={theme} setTheme={setTheme} />

                    <div className="hidden sm:block">
                        <UserAvatar name={user.name} initials={user.initials} />
                    </div>

                    <Button variant="ghost" className="p-2 w-10 h-10">
                        <LogOut className="w-5 h-5" />
                        <span className="sr-only">Logout</span>
                    </Button>
                </div>
            </div>
        </header>
    );
};// Generated comment for commit simulation
