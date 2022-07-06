import { Carousel } from "../components/carousel";
import { Layout } from "../components/layout";

export default function Contact() {
  return (
    <Layout title="Contact">
      <h2 className="text-3xl">Contact</h2>
      <ul>
        <li>
          <p>
            Email: <a href="mailto:[REDACTED]">[REDACTED]</a>
          </p>
        </li>
      </ul>
    </Layout>
  );
}
