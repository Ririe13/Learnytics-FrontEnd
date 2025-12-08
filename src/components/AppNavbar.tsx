import learnyticsLogo from "@/assets/learnytics-logo.png.png";

const navItems = [
    { title: "Dashboard", target: "#dashboard" },
    { title: "Leaderboard", target: "#leaderboard" },
];

export const AppNavbar = () => {
    const handleScroll = (target: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const el = document.querySelector(target);
        if (el) {
            (el as HTMLElement).scrollIntoView({ behavior: "smooth", block: "start" });
            // update URL hash without reloading
            if (history.pushState) {
                history.pushState(null, "", target);
            } else {
                location.hash = target;
            }
        }
    };
    return (
        <nav className="bg-card border-b border-border sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center gap-3">
                        <a href="#dashboard" onClick={handleScroll("#dashboard")} className="flex items-center gap-3">
                            <img src={learnyticsLogo} alt="Learnytics Logo" className="h-10 w-10 object-contain" />
                            <span className="font-bold text-lg text-foreground">Learnytics</span>
                        </a>
                    </div>
                    <div className="flex items-center gap-8">
                        {navItems.map((item) => (
                            <a
                                key={item.target}
                                href={item.target}
                                onClick={handleScroll(item.target)}
                                className="text-foreground hover:text-primary transition-colors font-medium"
                            >
                                {item.title}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    );
};
