import { NavLink } from "@/components/NavLink";
import learnyticsLogo from "@/assets/learnytics-logo.png";

const navItems = [
    { title: "Dashboard", path: "/" },
    { title: "Leaderboard", path: "/leaderboard" },
    { title: "Records", path: "/records" },
];

export const AppNavbar = () => {
    return (
        <nav className="bg-card border-b border-border sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center gap-3">
                        <img src={learnyticsLogo} alt="Learnytics Logo" className="h-10 w-10 object-contain" />
                        <span className="font-bold text-lg text-foreground">Learnytics</span>
                    </div>
                    <div className="flex items-center gap-8">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className="text-foreground hover:text-primary transition-colors font-medium"
                                activeClassName="text-primary font-semibold"
                            >
                                {item.title}
                            </NavLink>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    );
};
