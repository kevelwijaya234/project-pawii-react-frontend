import { useLoaderData, useRouteLoaderData } from "react-router";

const Home = () => {
  const { currentUser } = useRouteLoaderData("root-user");
  const data = useLoaderData();

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-6 px-4 py-8">
      {
        <div>
          <h1 className="text-2xl font-semibold">Halo, {currentUser?.username || "Pengguna"}</h1>
          <p className="text-base-content/70">Berikut daftar fakultas dari API.</p>
          <div className="overflow-x-auto">
            <table className="table table-zebra">
              <caption className="mb-3 text-left font-semibold">Daftar Fakultas</caption>
              <thead>
                <tr>
                  <th scope="col">No</th>
                  <th scope="col">Nama</th>
                  <th scope="col">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {data.items.length === 0 && (
                  <tr>
                    <td colSpan={3} className="text-center">
                      Belum ada data fakultas.
                    </td>
                  </tr>
                )}
                {data.items.map((fakultas, index) => (
                  <tr key={fakultas._id}>
                    <td>{index + 1}</td>
                    <td>{fakultas.name}</td>
                    <td className="space-x-2">
                      <button type="button" className="btn btn-primary btn-sm" disabled>
                        Edit
                      </button>
                      <button type="button" className="btn btn-secondary btn-sm" disabled>
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      }
    </div>
  );
};

export default Home;
