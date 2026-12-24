import { ThemeSwitcher } from "@features/theme-switcher/theme-switcher";
import { Logotype } from "@features/new-year";
import { Link } from "react-router";
import { AuthorizationCard } from "@widgets/authorization-card";
import { SidebarProvider } from "@shared/ui/sidebar";
import { useIsMobile } from "@shared/hooks";
export const Authorization = () => {
  const isMobile = useIsMobile();
  const background = isMobile
    ? "/authorization/background-mobile.webp"
    : "/authorization/background.png";

  return (
    <SidebarProvider>
      <link rel="preload" as="image" href={background} fetchPriority="high" />
      <div
        className="flex flex-col justify-between px-7 py-8 h-screen gap-6 items-center w-full bg-cover bg-center bg-no-repeat dark:bg-background/95 dark:bg-blend-overlay"
        style={{
          backgroundImage: `url(${background})`,
        }}
      >
        <div className="flex justify-between items-center w-full">
          <Link to={"/"}>
            <Logotype />
          </Link>
          <ThemeSwitcher />
        </div>
        <AuthorizationCard />
        <div className="not-sr-only" />
      </div>
    </SidebarProvider>
  );
};

export default Authorization;
