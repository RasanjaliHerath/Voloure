import { Link } from "react-router-dom";
import { ArrowLeft, Construction } from "lucide-react";
import { Button } from "../components/ui/button";
import CardComponents from "../components/ui/card";

const {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
} = CardComponents;


export default function PlaceholderPage({ title, description }) {
  return (
    <div className="min-h-screen bg-background py-16">
      <div className="container px-4">
        <div className="max-w-2xl mx-auto text-center">
          <Card className="border-dashed border-2">
            <CardHeader className="pb-6">
              <div className="mx-auto w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                <Construction className="h-8 w-8 text-muted-foreground" />
              </div>
              <CardTitle className="text-2xl">{title}</CardTitle>
              <CardDescription className="text-lg">
                {description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground">
                This page is currently under construction. We're working hard to bring you
                an amazing shopping experience with the latest {title.toLowerCase()}.
              </p>
              <p className="text-sm text-muted-foreground">
                Want us to prioritize this section? Let us know what you'd like to see here!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild>
                  <Link to="/">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Home
                  </Link>
                </Button>
                <Button variant="outline">
                  Request Features
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
