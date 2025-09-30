import { TouchableOpacity,Text } from "react-native";

const CommonButton = ({ title, setTitle }) => {
  return (
    <TouchableOpacity>
      <Text>{title}</Text>
    </TouchableOpacity>
  );
};

export default CommonButton;
