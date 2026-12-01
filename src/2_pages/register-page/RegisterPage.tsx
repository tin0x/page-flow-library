// RegisterPage.tsx
import Register from '@features/register';
import useToggleTitle from '@shared/lib/hooks/ui/useToggleTitle';
import FormWrapper from '@shared/ui/form-wrapper/FormWrapper';
import LayoutFormWrapper from '@shared/ui/layout-form-wrapper/LayoutFormWrapper';

const RegisterPage = () => {
  useToggleTitle('Register');

  return (
    <LayoutFormWrapper>
      <section className="relative z-10 flex min-h-full w-full items-center justify-center px-5 py-8 md:px-0">
        <FormWrapper
          title="Registration"
          subtitle="For home & research use"
          hintText="Already a User?"
          linkText="Login now"
          hintPath="/login"
        >
          <Register />
        </FormWrapper>
      </section>
    </LayoutFormWrapper>
  );
};

export default RegisterPage;
