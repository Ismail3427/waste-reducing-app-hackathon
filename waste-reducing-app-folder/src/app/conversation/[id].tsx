import ConversationComponent from "@/components/conversation";
import { useLocalSearchParams } from "expo-router";
import { ScrollView, View } from "react-native";

const ConversationPage = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <ScrollView>
      <View>
        <ConversationComponent id={id} />
      </View>
    </ScrollView>
  );
};

export default ConversationPage;
