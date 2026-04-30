import { Text, TouchableOpacity } from "react-native-mobile"
import { stylesButton } from "../styles/stylesButton.JS"

 <TouchableOpacity style={[stylesButton.button, stylesButton.danger]} activeOpacity={0.6}>
          <Text>Danger</Text>
</TouchableOpacity>