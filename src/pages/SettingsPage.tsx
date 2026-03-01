import { useForm } from "react-hook-form";

export const SettingsPage = () => {
    const { register, handleSubmit } = useForm();
    return (
        <div>
            <h1>Settings</h1>
            <form onSubmit={handleSubmit((data: any) => console.log(data))}>
                <input {...register('name')} />
                <input type="submit" />
            </form>
        </div>
    );
};
