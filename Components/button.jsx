import { TouchableOpacity, Text } from "react-native"
const ButtonCom = ({ onPress, label, bgColor }) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            style={{
                backgroundColor: bgColor,
                padding: 10,
                margin: 10,
                borderRadius: 5,
                width: 200,
                alignItems: 'center'
            }}
        >
            <Text style={{ color: "white", fontSize: 18 }}>{label}</Text>
        </TouchableOpacity>
    )
}

export default ButtonCom