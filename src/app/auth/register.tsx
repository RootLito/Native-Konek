import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button, ButtonText } from "@/components/ui/button";
import { Input, InputField, InputIcon, InputSlot } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import { Eye, EyeOff, Lock, Mail, User } from "lucide-react-native";

export default function RegisterScreen() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handlePasswordState = () => {
    setShowPassword((showState) => !showState);
  };

  const handleConfirmPasswordState = () => {
    setShowConfirmPassword((showState) => !showState);
  };

  const handleRegister = () => {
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
        Create Account
      </Text>

      <Input>
        <InputSlot>
          <InputIcon as={User} />
        </InputSlot>
        <InputField placeholder="Username" />
      </Input>

      <Input>
        <InputSlot>
          <InputIcon as={Mail} />
        </InputSlot>
        <InputField placeholder="Email" />
      </Input>

      <Input>
        <InputSlot>
          <InputIcon as={Lock} />
        </InputSlot>
        <InputField
          placeholder="Password"
          type={showPassword ? "text" : "password"}
        />
        <InputSlot onPress={handlePasswordState}>
          <InputIcon as={showPassword ? Eye : EyeOff} />
        </InputSlot>
      </Input>

      <Input>
        <InputSlot>
          <InputIcon as={Lock} />
        </InputSlot>
        <InputField
          placeholder="Confirm Password"
          type={showConfirmPassword ? "text" : "password"}
        />
        <InputSlot onPress={handleConfirmPasswordState}>
          <InputIcon as={showConfirmPassword ? Eye : EyeOff} />
        </InputSlot>
      </Input>

      <Button onPress={handleRegister}>
        <ButtonText>Register</ButtonText>
      </Button>

      <Text size="sm">
        Already have an account?{" "}
        <Text
          size="sm"
          bold
          onPress={() => router.push("/auth/login")}
          style={{ textDecorationLine: "underline" }}
        >
          Login
        </Text>
      </Text>
    </SafeAreaView>
  );
}
