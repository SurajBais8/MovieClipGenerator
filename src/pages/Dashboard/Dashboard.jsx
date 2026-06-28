import Layout from "../../components/layout/Layout";

export default function Dashboard() {

    return (

        <Layout>

            <div className="grid grid-cols-4 gap-6">

                <div className="bg-slate-900 p-6 rounded-xl">

                    <h2 className="text-slate-400">

                        Uploaded Movies

                    </h2>

                    <h1 className="text-4xl font-bold mt-4">

                        0

                    </h1>

                </div>

                <div className="bg-slate-900 p-6 rounded-xl">

                    <h2 className="text-slate-400">

                        Generated Clips

                    </h2>

                    <h1 className="text-4xl font-bold mt-4">

                        0

                    </h1>

                </div>

                <div className="bg-slate-900 p-6 rounded-xl">

                    <h2 className="text-slate-400">

                        Downloads

                    </h2>

                    <h1 className="text-4xl font-bold mt-4">

                        0

                    </h1>

                </div>

                <div className="bg-slate-900 p-6 rounded-xl">

                    <h2 className="text-slate-400">

                        Processing

                    </h2>

                    <h1 className="text-4xl font-bold mt-4">

                        0

                    </h1>

                </div>

            </div>

        </Layout>

    );

}