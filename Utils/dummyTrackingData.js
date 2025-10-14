const createTrackingEntry = ({
  type,
  status,
  item,
  itemId,
  quantity,
  location,
  mode,
  person,
  contact,
}) => {
  return {
    type: type || "Unknown",
    status: status || "Pending",
    item: item || "N/A",
    itemId: itemId || "N/A",
    quantity: quantity || 0,
    location: location || "N/A",
    mode: mode || "N/A",
    person: person || "N/A",
    contact: contact || "N/A",
    date: new Date().toLocaleString(),
  };
};
console.log("createTrackingEntry: ", createTrackingEntry);



export default createTrackingEntry;
