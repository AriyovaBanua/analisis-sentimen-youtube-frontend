// import { useNavigate } from "react-router-dom";
// import { HistoryList } from "@/components/HistoryList";
// import { useHistory } from "@/hooks/useHistory";
// import type { AnalysisHistoryItem } from "@/types";

// const History = () => {
//   const navigate = useNavigate();
//   const { history, deleteItem, clearAll } = useHistory();

//   const handleSelect = (item: AnalysisHistoryItem) => {
//     sessionStorage.setItem("currentAnalysis", JSON.stringify(item));
//     navigate("/dashboard");
//   };

//   return (
//     <div className="max-w-2xl mx-auto space-y-6">
//       <div>
//         <h1 className="text-2xl font-bold">Analysis History</h1>
//         <p className="text-muted-foreground">View and reload your past analyses.</p>
//       </div>

//       <HistoryList
//         history={history}
//         onSelect={handleSelect}
//         onDelete={deleteItem}
//         onClearAll={clearAll}
//       />
//     </div>
//   );
// };

// export default History;
