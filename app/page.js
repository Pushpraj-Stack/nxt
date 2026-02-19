// app/page.js
import GameCategories from "./components/GameCategories";
import HeroBanner from "./components/HeroBanner";
import { Skiper4 } from "./components/skiper4";
import { Skiper39 } from "./components/skiper39";
import { Skiper31 } from "./components/skiper31";
export const metadata = {
    title: 'Home | My Awesome App',
    description: 'Next.js mein aapka swagat hai!',
};
export default function HomePage() {
    return (
        <main>
            <HeroBanner />
            <GameCategories />

            <Skiper39 />

        </main>
    );
}