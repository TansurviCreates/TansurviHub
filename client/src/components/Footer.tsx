import React from 'react';
import { Heart, QrCode } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import qrCodeImage from '@assets/WhatsApp Image 2025-09-26 at 00.50.02_1758828128680.jpeg';

const Footer: React.FC = () => {
  return (
    <footer className="bg-muted/30 border-t mt-12">
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-2xl mx-auto">
          <Card className="text-center">
            <CardHeader>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Heart className="h-6 w-6 text-red-500" />
                <CardTitle className="text-xl">Support My Project</CardTitle>
              </div>
              <p className="text-muted-foreground">
                Help keep Tansurvi's Hub running and support the development of new features
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-center">
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <img 
                    src={qrCodeImage} 
                    alt="Support QR Code"
                    className="w-48 h-48 object-contain rounded"
                    data-testid="img-support-qr-code"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <QrCode className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    Scan QR code to support
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Your support helps maintain this educational platform for MSBTE students
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="text-center mt-6 pt-6 border-t border-border">
          <p className="text-sm text-muted-foreground">
            © 2025 Tansurvi's Hub. Built with ❤️ for MSBTE students.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;