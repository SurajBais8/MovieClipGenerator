import DashboardLayout from "../../components/layout/DashboardLayout";
import { Button } from "../../components/ui/Button";

export default function DashboardPage() {
    return (
        <DashboardLayout>
            <h1 className="text-3xl font-bold mb-6">
                Dashboard
            </h1>

            <Button>
                Upload Movie
            </Button>
        </DashboardLayout>
    );
}