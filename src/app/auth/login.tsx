import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button, ButtonText } from "@/components/ui/button";
import { Input, InputField, InputIcon, InputSlot } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import { Eye, EyeOff, Lock, User } from "lucide-react-native";

export default function LoginScreen() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const handleState = () => {
    setShowPassword((showState) => !showState);
  };

  const handleLogin = () => {
    router.push("/(tabs)");
  };

  return (
    <SafeAreaView style={{ flex: 1, padding: 14 }}>
      <Image
        source={require("../../../assets/images/bfar-light.png")}
        contentFit="contain"
        style={{ width: 120, height: 120 }}
        transition={500}
      />

      <Text bold size="3xl">
        BFAR Konek
      </Text>

      <Text className="mb-8 text-gray-400">
        Welcome, please enter your credentials.
      </Text>

      <Input className="mb-2">
        <InputSlot>
          <InputIcon as={User} />
        </InputSlot>
        <InputField placeholder="Username or Email" />
      </Input>

      <Input className="mb-2">
        <InputSlot>
          <InputIcon as={Lock} />
        </InputSlot>
        <InputField
          placeholder="Password"
          type={showPassword ? "text" : "password"}
        />
        <InputSlot onPress={handleState}>
          <InputIcon as={showPassword ? Eye : EyeOff} />
        </InputSlot>
      </Input>

      <Button onPress={handleLogin} className="mb-4">
        <ButtonText>Login</ButtonText>
      </Button>

      <Text size="sm">
        Don't have an account?{" "}
        <Text
          size="sm"
          bold
          underline
          onPress={() => router.push("/auth/register")}
        >
          Register
        </Text>
      </Text>
    </SafeAreaView>
  );
}
