import { useNavigate } from "react-router-dom";
import { Registerschema } from "../Components/FormSchema/Registerschema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import API from "../Components/api";

function Register() {
    const navigate = useNavigate();
    const {register,handleSubmit,formState: { errors } } = useForm({
        resolver: zodResolver(Registerschema)
    });
    const onSubmit = async (data) => {
        console.log(data);
        try {
            const response = await API.post("/api/users/register", data);
            console.log(response.data);
            if (response.data.success === true) {
                alert("BusGo Registration Successful");
                navigate("/login", {
                    state: data
                });
            }
        } catch (error) {
            console.log(error);
            console.log("Backend Error:", error.response?.data);
            console.log("Form Data:", data);
            alert(error.response?.data?.message || "Registration Failed");
        }
    };
    return (
        <div className="register">
            <h1>BusGo Register</h1>
            <form onSubmit={handleSubmit(onSubmit, (errors) => console.log(errors))}>
                <label htmlFor="username">Name</label>
                <input type="text" id="name" placeholder="Enter your name" required {...register("username")}/>
                <p>{errors.name?.message}</p>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder="Enter your email" required {...register("email")}/>
                <p>{errors.email?.message}</p>
                <label htmlFor="password">Password</label>
                <input type="password" id="password" placeholder="Enter your password" required {...register("password")}/>
                <p>{errors.password?.message}</p>
                <label htmlFor="age">Age</label>
                <input type="number" id="age" placeholder="Enter your age"  required {...register("age", { valueAsNumber: true })}/>
                <p>{errors.age?.message}</p>
                <button type="submit">Register</button>
            </form>
        </div>
    );
}
export default Register;