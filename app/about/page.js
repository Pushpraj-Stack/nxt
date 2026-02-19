// app/about/page.js
import Link from 'next/link';
export const metadata = {
    title: 'About Us | My Awesome App',
    description: 'Humari team ke baare mein jaaniye.',
};
export default function AboutPage() {
    return (
        <div>
            <h1>About Us</h1>
            <p>Hum ek aisi team hain jo Next.js seekh rahi hai!</p>
            <Link href="/">Home</Link>
            <div style={{ color: 'red' }}>
                <Link href="/contact">Contact</Link>
            </div>
        </div>

    );
}