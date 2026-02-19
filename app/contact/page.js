// app/contact/page.js

export const metadata = {
    title: 'Contact Us | My Awesome App',
    description: 'Humse contact karein.',
};
export default function ContactPage() {
    return (
        <div>
            <h1>Contact Us</h1>
            <p>Aap humein email kar sakte hain: contact@example.com</p>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '300px' }}>
                <input type="text" placeholder="Aapka Naam" style={{ padding: '8px' }} />
                <textarea placeholder="Aapka Message" style={{ padding: '8px' }}></textarea>
                <button style={{ padding: '10px', cursor: 'pointer' }}>Bhejein</button>
            </form>
        </div>
    );
}