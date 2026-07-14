import SharedLayout from "../shared/layouts/Layout";

export default function PrivacyPolicyPage() {
    return (
        <SharedLayout>
            <div className="relative isolate bg-white px-6 py-24 sm:py-32 lg:px-8">
                <div className="mx-auto max-w-3xl text-base leading-7 text-gray-700">
                    <p className="text-base font-semibold leading-7 text-indigo-600">Privacy Policy</p>
                    <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Privacy Policy for Smileline Consulting</h1>
                    <p className="mt-6 text-xl leading-8">
                        This Privacy Policy describes how Smileline Consulting we collects, uses, and shares your personal information when you use our website.
                    </p>
                    <div className="mt-10 max-w-2xl">
                        <p>Last updated: March 25, 2026</p>

                        <h2 className="mt-8 text-2xl font-bold tracking-tight text-gray-900">Information We Collect</h2>
                        <p className="mt-6">
                            We collect information that you provide to us directly, such as when you create an account, fill out a form, or otherwise communicate with us. This information may include your name, email address, phone number, and any other information you choose to provide.
                        </p>
                        <p className="mt-6">
                            We also automatically collect certain information when you visit, use, or navigate the Service. This information does not reveal your specific identity but may include device and usage information, such as your IP address, browser and device characteristics, operating system, language preferences, referring URLs, device name, country, location, and other technical information.
                        </p>

                        <h2 className="mt-8 text-2xl font-bold tracking-tight text-gray-900">How We Use Your Information</h2>
                        <p className="mt-6">
                            We use the information we collect for various purposes, including to:
                        </p>
                        <ul className="mt-6 list-disc list-inside space-y-2">
                            <li>Provide, operate, and maintain our Service</li>
                            <li>Improve, personalize, and expand our Service</li>
                            <li>Understand and analyze how you use our Service</li>
                            <li>Develop new products, services, features, and functionality</li>
                            <li>Communicate with you, either directly or through one of our partners</li>
                            <li>Send you emails</li>
                            <li>Find and prevent fraud</li>
                        </ul>

                        <h2 className="mt-8 text-2xl font-bold tracking-tight text-gray-900">Sharing Your Information</h2>
                        <p className="mt-6">
                            We do not share your personal information with third parties except as described in this Privacy Policy. We may share your personal information with:
                        </p>
                        <ul className="mt-6 list-disc list-inside space-y-2">
                            <li>Service providers who perform services on our behalf.</li>
                            <li>Law enforcement, if required by law.</li>
                        </ul>

                        <h2 className="mt-8 text-2xl font-bold tracking-tight text-gray-900">Data Security</h2>
                        <p className="mt-6">
                            We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable.
                        </p>

                        <h2 className="mt-8 text-2xl font-bold tracking-tight text-gray-900">Your Privacy Rights</h2>
                        <p className="mt-6">
                            Depending on your location, you may have certain rights regarding your personal information, such as the right to access, correct, or delete your personal information.
                        </p>

                        <h2 className="mt-8 text-2xl font-bold tracking-tight text-gray-900">Changes to This Privacy Policy</h2>
                        <p className="mt-6">
                            We may update this Privacy Policy from time to time. The updated version will be indicated by an updated "Last updated" date.
                        </p>
                        
                        <h2 className="mt-8 text-2xl font-bold tracking-tight text-gray-900">Contact Us</h2>
                        <p className="mt-6">
                            If you have any questions about this Privacy Policy, you can contact us at:
                            <br />
                            Smileline Consulting
                            <br />
                            Email: contact@smilelineconsulting.com
                        </p>
                    </div>
                </div>
            </div>
        </SharedLayout>
    );
}
