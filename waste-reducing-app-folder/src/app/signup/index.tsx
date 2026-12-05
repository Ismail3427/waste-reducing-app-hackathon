import SignupComponent from "@/components/signup";
import { ScrollView, View } from "react-native";

const SignupPage = () => {
  return (
    <ScrollView>
      <View>
        <SignupComponent />
      </View>
    </ScrollView>
  );
};

export default SignupPage;
