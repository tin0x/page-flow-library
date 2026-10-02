import Register from '@features/register/ui/Register';
import FormWrapper from '@shared/ui/form-wrapper/FormWrapper';
import LayoutFormWrapper from '@shared/ui/layout-form-wrapper/LayoutFormWrapper';

const RegisterPage = () => {
  return (
    <LayoutFormWrapper>
      <section className="absolute top-1/2 left-1/2 z-1000 w-1/3 -translate-1/2">
        <FormWrapper
          title="Registration"
          subtitle="For Both Staff & Students"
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
