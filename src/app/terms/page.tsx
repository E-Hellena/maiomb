
import { LegalPage, type LegalSection } from "@/components/site/legal";
import type { Metadata } from "next";

const sections: LegalSection[] = [
    {
        heading: "1. About Maiomb",
        body: (
            <p>
                Maiomb is an online shopping platform that allows users to
                browse stores, discover products, and place orders through
                participating sellers. Maiomb provides a platform for
                customers and sellers to interact and manage the ordering
                process. The role of Maiomb in each transaction depends on
                the services it provides and the applicable arrangements
                with sellers.
            </p>
        ),
    },
    {
        heading: "2. Eligibility and accounts",
        body: (
            <p>
                Users may browse available stores and products without an
                account. An account is required to complete an order.
                You agree to provide accurate information when registering
                or placing an order and to keep your account credentials
                secure. You are responsible for activity carried out through
                your account. Please contact us if you suspect unauthorized
                access.
            </p>
        ),
    },
    {
        heading: "3. Products and sellers",
        body: (
            <p>
                Products are offered through stores and sellers available
                on Maiomb. Product descriptions, images, prices, availability,
                and other details should be reviewed before placing an order.
                Product availability and the information provided may change.
                Where a seller is responsible for fulfilling an order, that
                seller is responsible for confirming availability and
                preparing the order in accordance with the applicable
                arrangements and laws.
            </p>
        ),
    },
    {
        heading: "4. Orders and acceptance",
        body: (
            <p>
                Submitting an order through Maiomb does not necessarily mean
                that the order has been accepted. The relevant store or
                seller must review and accept the order before the process
                proceeds to payment. If an order cannot be fulfilled, the
                customer should be informed and any payment already made
                should be handled in accordance with the applicable refund
                policy and law.
            </p>
        ),
    },
    {
        heading: "5. Payments, cancellations, and refunds",
        body: (
            <p>
                After a seller accepts an order, the customer can proceed
                with the payment process made available through Maiomb.
                Available payment methods, payment deadlines, cancellation
                conditions, and refund procedures may depend on the
                transaction and the relevant seller. Any applicable fees
                and payment conditions should be communicated before
                payment. Nothing in these terms removes rights that
                consumers have under applicable law.
            </p>
        ),
    },
    {
        heading: "6. Delivery and order completion",
        body: (
            <p>
                After payment, the customer should follow the order status
                and delivery instructions provided through Maiomb or the
                relevant seller. Delivery times may vary depending on the
                seller, delivery service, destination, and product
                availability. Customers should provide accurate delivery
                information and contact the relevant support channel if
                there is a problem with an order. Order completion should
                follow the process provided in the app.
            </p>
        ),
    },
    {
        heading: "7. Communication and user conduct",
        body: (
            <p>
                Maiomb may provide chat functionality that allows customers
                and sellers to communicate about products and orders.
                Users must communicate respectfully and must not use the
                platform for fraud, harassment, unlawful activity, or
                sharing prohibited content. Users must not misuse the
                platform or attempt to interfere with its security or
                operation. Maiomb may investigate reported misuse and take
                appropriate action in accordance with its policies and
                applicable law.
            </p>
        ),
    },
    {
        heading: "8. Account deletion and personal data",
        body: (
            <p>
                Users may request deletion of their Maiomb account and
                associated personal data through the account deletion
                process provided by Maiomb. Some information may need to
                be retained where required by law or for legitimate
                purposes such as resolving disputes, preventing fraud,
                or maintaining legally required transaction records.
                Data shared with sellers or external service providers
                may also be subject to their applicable policies and
                legal obligations. Please consult the Maiomb Privacy
                Policy for details about data collection, use, sharing,
                retention, and deletion.
            </p>
        ),
    },
    {
        heading: "9. Intellectual property",
        body: (
            <p>
                The Maiomb name, logo, software, design, and other
                platform materials are owned by or licensed to their
                respective rights holders. You may use the platform
                only for its intended purposes and must not copy,
                distribute, modify, or commercially exploit protected
                materials without the required authorization. Product
                names, trademarks, and images belonging to sellers
                or other third parties remain the property of their
                respective owners.
            </p>
        ),
    },
    {
        heading: "10. Service availability and liability",
        body: (
            <p>
                We aim to keep Maiomb available and functioning properly,
                but we cannot guarantee uninterrupted or error-free
                service. To the extent permitted by applicable law,
                Maiomb is not responsible for interruptions beyond its
                reasonable control. Nothing in these terms excludes
                or limits liability where such exclusion or limitation
                is prohibited by law.
            </p>
        ),
    },
    {
        heading: "11. Changes to these terms",
        body: (
            <p>
                We may update these terms to reflect changes to Maiomb,
                its services, or applicable legal requirements. The
                latest revision date will be displayed on this page.
                Where required by law, we will provide notice of
                material changes. Continued use of Maiomb after changes
                take effect is subject to applicable law and any
                consent requirements.
            </p>
        ),
    },
    {
        heading: "12. Contact",
        body: (
            <p>
                If you have questions about these terms, an order, or
                the use of Maiomb, contact us through the official
                contact details or support channels provided on the
                Maiomb website or in the app.
            </p>
        ),
    },
];

export const metadata: Metadata = {
    title: "Terms and Conditions | Maiomb",
    description:
        "Read the terms governing the use of Maiomb, including accounts, stores, orders, payments, delivery, and account deletion.",
    openGraph: {
        title: "Terms and Conditions | Maiomb",
        description:
            "Terms governing the use of the Maiomb shopping platform.",
        type: "website",
    },
    twitter: {
        card: "summary",
    },
};

export default function Terms() {
    return (
        <LegalPage
            title="Terms and Conditions"
            intro="Welcome to Maiomb. These terms explain the rules for using our shopping platform, placing orders, communicating with sellers, and completing purchases."
            updated="October 22, 2026"
            sections={sections}
        />
    );
}
