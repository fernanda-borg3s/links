import { Text, Pressable, PressableProps } from "react-native"
import { MaterialIcons } from "@expo/vector-icons";

import { colors } from "@/styles/colors";
import { styles } from "./styles";

type Props = PressableProps &{
    name:String;
    isSelected: boolean
    icon: keyof typeof MaterialIcons.glyphMap 
    //significa que vai extrair a tipagem baseado nas chvaves, que são os icones que estão diponiveis no materialIcons
}
export function Category({ name, icon, isSelected, ...rest }: Props){
    const color = isSelected ? colors.green[300] : colors.gray[400]
    return(
        <Pressable style={styles.container} {...rest}>
            <MaterialIcons name={icon} size={16} color={color}/>
            <Text style={[styles.name, {color}]}>{name}</Text>
        </Pressable>
    )
}

// ao utilizar o export sem o default ao utilizar esse componente o nome deve ficar igual ao nome da função.
//assim, ao ultilizar "export default" posso utilizar o componente com qualquer nome la no import
// JA PARA AS PAGINAS É REGRA UTILIZAR O default