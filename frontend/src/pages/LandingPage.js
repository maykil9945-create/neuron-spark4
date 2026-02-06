import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BookOpen, Users } from "lucide-react";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      {/* Logo */}
      <div className="text-center mb-16">
        <h1 className="text-6xl font-extrabold text-indigo-900 mb-3 tracking-tight" data-testid="app-logo">
          Neuron Spark
        </h1>
        <div className="w-24 h-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto rounded-full"></div>
      </div>

      {/* Hero Section */}
      <div className="text-center max-w-4xl mb-16">
        <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-8 leading-tight" data-testid="landing-title">
          Program yapmak zor değil. Kolaylaştırılmış sistemle hemen başla.
        </h2>
        <p className="text-xl md:text-2xl text-gray-600 mb-12 font-medium leading-relaxed" data-testid="landing-subtitle">
          Bugün ne çalışacağını düşünme. Biz senin için sadeleştirdik.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
          <Button
            size="lg"
            className="w-full sm:w-auto text-lg px-10 py-7 bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:shadow-xl transition-all duration-200 font-semibold"
            onClick={() => navigate("/program/create")}
            data-testid="create-program-btn"
          >
            <BookOpen className="mr-2 h-5 w-5" />
            Programı Oluştur
          </Button>
          
          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto text-lg px-10 py-7 border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 hover:border-indigo-700 shadow-md hover:shadow-lg transition-all duration-200 font-semibold"
            onClick={() => navigate("/rooms")}
            data-testid="join-rooms-btn"
          >
            <Users className="mr-2 h-5 w-5" />
            Online Odalara Katıl
          </Button>
        </div>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mt-16">
        <div className="text-center p-8 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-100" data-testid="feature-card-program">
          <div className="text-5xl mb-4">📚</div>
          <h3 className="font-bold text-xl mb-3 text-gray-900">Kişisel Program</h3>
          <p className="text-gray-600 leading-relaxed">Hedefine özel çalışma programı oluştur</p>
        </div>

        <div className="text-center p-8 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-100" data-testid="feature-card-rooms">
          <div className="text-5xl mb-4">👥</div>
          <h3 className="font-bold text-xl mb-3 text-gray-900">Online Odalar</h3>
          <p className="text-gray-600 leading-relaxed">Arkadaşlarınla birlikte çalış</p>
        </div>

        <div className="text-center p-8 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-100" data-testid="feature-card-track">
          <div className="text-5xl mb-4">⏱️</div>
          <h3 className="font-bold text-xl mb-3 text-gray-900">İlerleme Takibi</h3>
          <p className="text-gray-600 leading-relaxed">Günlük hedeflerini tamamla</p>
        </div>
      </div>
    </div>
  );
}
