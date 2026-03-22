import { gql, useQuery } from "@apollo/client";

const HELLO_QUERY = gql`
  query Hello {
    hello
  }
`;

interface HelloData {
  hello: string;
}

export default function App() {
  const { loading, error, data } = useQuery<HelloData>(HELLO_QUERY);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-md p-10 max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Meadow App</h1>

        {loading && (
          <p className="text-gray-500 animate-pulse">Loading...</p>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-600 text-sm font-medium">Error</p>
            <p className="text-red-500 text-sm mt-1">{error.message}</p>
          </div>
        )}

        {data && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-700 text-lg font-medium">{data.hello}</p>
          </div>
        )}
      </div>
    </div>
  );
}
