import LoginComponent from "@/components/login";
import { ScrollView, View } from "react-native";

const LoginPage = () => {
  return (
    <ScrollView>
      <View>
        <LoginComponent />
      </View>
    </ScrollView>
  );
};

export default LoginPage;
