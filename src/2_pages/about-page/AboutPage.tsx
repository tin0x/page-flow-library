import { appFeatures } from '@pages/about-page/constants';
import useToggleTitle from '@shared/lib/hooks/ui/useToggleTitle';
import Logo from '@shared/ui/logo/Logo';

const AboutPage = () => {
  useToggleTitle('About');

  return (
    <section className="flex flex-col gap-10 md:gap-20">
      <h1 className="text-3xl font-bold">About</h1>
      <div className="shadow-popover bg-bg-primary m-auto flex max-w-max flex-col items-center gap-5 rounded-2xl px-4 py-10">
        <Logo />
        <div className="w-full md:max-w-2xl text-center text-lg italic">
          <p>
            Page Flow Library is a modern web application designed to help readers discover new books, filter titles,
            and dive into detailed descriptions and author insights. Build your personal shelf, track what you are
            currently reading, and keep your favorite stories organized in one place.
          </p>
        </div>
      </div>
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {appFeatures.map((feature) => (
          <li className="flex" key={feature.title}>
            <div className="shadow-popover bg-bg-primary flex h-full w-full flex-col gap-5 rounded-2xl px-4 py-10 text-center">
              <span className="text-xl font-bold">{feature.title}</span>
              <p className="text-lg italic">{feature.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default AboutPage;
