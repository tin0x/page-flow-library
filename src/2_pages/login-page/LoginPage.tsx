import Login from '@features/login';
import useToggleTitle from '@shared/lib/hooks/ui/useToggleTitle';
import FormWrapper from '@shared/ui/form-wrapper/FormWrapper';
import LayoutFormWrapper from '@shared/ui/layout-form-wrapper/LayoutFormWrapper';

const LoginPage = () => {
  useToggleTitle('Login');

  return (
    <LayoutFormWrapper>
      <section className="absolute top-1/2 left-1/2 z-1000 w-full md:px-0 px-5 -translate-1/2">
        <FormWrapper
          title="Welcome Back !"
          subtitle="Sign in to continue to your digital library"
          hintPath="/register"
          hintText="New User?"
          linkText="Register Here"
        >
          <Login />
        </FormWrapper>
      </section>
    </LayoutFormWrapper>
  );
};

export default LoginPage;
