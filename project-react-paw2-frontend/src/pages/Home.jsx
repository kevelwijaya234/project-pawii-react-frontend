import { useState } from "react";
import { useLoaderData, useNavigate, useRevalidator, useRouteLoaderData } from "react-router";

import http from "../../utils/http";

const Home = () => {
  const { currentUser } = useRouteLoaderData("root-user");
  const data = useLoaderData();
  const navigate = useNavigate();
  const revalidator = useRevalidator();

  const [notice, setNotice] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const removeData = async (fakultas) => {
    const confirmed = window.confirm(`Hapus fakultas "${fakultas.name}"?`);

    if (!confirmed) {
      return;
    }

    setNotice(null);
    setDeletingId(fakultas._id);

    try {
      const response = await http.delete(`/fakultas/${fakultas._id}`);

      setNotice({
        type: "success",
        text: response.data?.meta?.message || `Fakultas ${fakultas.name} berhasil dihapus.`,
      });

      await revalidator.revalidate();
    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.removeItem("paw2-auth");
        localStorage.removeItem("paw2-user");
        await navigate("/", { replace: true });
        return;
      }

      setNotice({
        type: "error",
        text: error.response?.data?.meta?.message || "Gagal menghapus data fakultas.",
      });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-semibold">Halo, {currentUser?.username || "Pengguna"}</h1>
        <p className="text-base-content/70">Berikut daftar fakultas dari API.</p>

        {notice && (
          <div role={notice.type === "success" ? "status" : "alert"} className={`alert ${notice.type === "success" ? "alert-success" : "alert-error"} my-4`}>
            <span>{notice.message}</span>
          </div>
        )}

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
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => removeData(fakultas)} disabled={deletingId !== null}>
                      {deletingId === fakultas._id ? "Menghapus..." : "Hapus"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {notice && (
            <div role={notice.type === "error" ? "alert" : "status"} className={`alert ${notice.type === "error" ? "alert-error" : "alert-success"}`}>
              <span>{notice.text}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
