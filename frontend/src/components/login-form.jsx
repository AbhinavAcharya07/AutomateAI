import { cn } from "cn";
import { FcGoogle } from "react-icons/fc";
import { Button } from "@/components/ui/button";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/fireBase";
import {useDispatch} from "react-redux"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {login} from "@/features/auth";
import { setUserData } from "@/redux/userSlice";
export function LoginForm({ className, ...props }) {

  const dispatch = useDispatch()

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log(result);
      const token = await result.user.getIdToken();
      const data = await login(token)
      console.log(data)
      dispatch(setUserData(data))
    } catch (error) {
      // if (error.code === "auth/popup-closed-by-user") return;
    console.error(error);
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="border-0 bg-transparent shadow-none">
        <CardHeader className=" space-y-3 text-center">
          <CardTitle className="text-2xl font-semibold tracking-tight text-white">
            Welcome back
          </CardTitle>
          <CardDescription className="text-sm text-zinc-400">
            Login with your Apple or Google account
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-4">
          <form>
            <FieldGroup>
              <Field>
                <Button
                  variant="outline"
                  type="button"
                  className="h-12 w-full gap-3 rounded-xl border-white/10 bg-white/[0.08] text-sm font-medium text-white transition hover:bg-white/[0.12] hover:border-violet-400/50 hover:text-white"
                  onClick={handleGoogleLogin}
                >
                  <FcGoogle />
                  Login with Google
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
