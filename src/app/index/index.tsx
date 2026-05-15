import { Image, View, Text, TouchableOpacity, FlatList, Modal } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

import { styles } from "./styles";
import { colors } from "@/styles/colors";

import { categories } from "@/utils/categories";
import { Category } from "@/components/category";

import { Link } from "@/components/link";
import { Categories } from "@/components/categories";
import { Option } from "@/components/option";

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={require("@/assets/logo.png")} style={styles.logo} />
        <TouchableOpacity>
          <MaterialIcons name="add" size={32} color={colors.green[300]} />
        </TouchableOpacity>
      </View>
    <Categories />
    
    <FlatList 
    data={["1", "2", "3"]}
    keyExtractor={(item) => item}
    renderItem={() => (
      <Link name="Google" url="https://www.google.com" onDetails={() => {}} />
    )}
    style={styles.links}
    contentContainerStyle={styles.linksContent}
    showsVerticalScrollIndicator={false}/>

    <Modal transparent>
      <View style={styles.modal}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalCategory}>Curso</Text>
            <TouchableOpacity>
              <MaterialIcons name="close" size={24} color={colors.gray[400]} />
            </TouchableOpacity>
            
          </View>
          <Text style={styles.modalLinkName}>Rockeset</Text>
          <Text style={styles.modalUrl}>https://www.google.com</Text>
          <View style={styles.modalFooter}>
            <Option name="Excluir" icon="delete" variant="secondary"/>
            <Option name="Abrir" icon="language"/>
          </View>
        </View>
      </View>
    </Modal>
    </View>
  );
}
