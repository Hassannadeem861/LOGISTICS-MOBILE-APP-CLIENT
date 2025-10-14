import { StyleSheet } from "react-native";

const globalFontStyle = StyleSheet.create({
  inputLabel: {
    fontSize: 13,
    color: "#8E8E93",
    marginBottom: 5,
    fontWeight: "400",
    letterSpacing: 0.2,
  },
  searchButtonText: {
    fontSize: 15,
    color: "white",
    // marginBottom: 7,
    fontWeight: "400",
    letterSpacing: 0.2,
  },
  partialGetinButton: {
    // backgroundColor: "#5063BF",
    fontSize: 13,
    color: "white",
    // marginBottom: 7,
    fontWeight: "400",
    letterSpacing: 0.2,
  },

  globalBtnColor: {
    color: "#5063BF",
  },

  backgroundColor: {
    backgroundColor: "#FFFFFF",
  },

  title: {
    fontSize: 35,
    fontWeight: "900",
    color: "#1E1E1E",
    textAlign: "left",
    marginBottom: 40,
  },

  brandCircles: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 30,
  },

  circle1: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#5063BF",
    position: "absolute",
    left: "30%",
  },

  circle2: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#8EDFEB",
    position: "absolute",
    left: "35%",
  },

  form: {
    gap: 20,
  },

  input: {
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
    fontSize: 16,
    color: "#2c3e50",
    paddingVertical: 10,
    paddingHorizontal: 5,
  },

  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },

  eyeIcon: {
    paddingHorizontal: 10,
  },

  loginButton: {
    backgroundColor: "#5063BF",
    borderRadius: 25,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },

  loginButtonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
    fontFamily: "System",
  },
});

export default globalFontStyle;
