'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface Resource {
  id: string;
  name: string;
  description: string;
  type: string;
  cost: string;
  url: string;
  subjects?: string[];
}

export function ResourcesDirectory() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadResources = async () => {
      try {
        const response = await fetch('/api/resources');
        if (response.ok) {
          const data = await response.json();
          setResources(data.resources || []);
        }
      } catch (error) {
        console.error('[v0] Error loading resources:', error);
      } finally {
        setLoading(false);
      }
    };

    loadResources();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-muted-foreground">Loading resources...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {resources.length === 0 ? (
        <div className="text-muted-foreground">No resources available</div>
      ) : (
        resources.map((resource) => (
          <Card key={resource.id} className="p-6 bg-card border-border">
            <div className="flex gap-4">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {resource.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {resource.description}
                </p>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="font-medium text-foreground">Type:</span>
                    <span className="text-muted-foreground ml-2">{resource.type}</span>
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Cost:</span>
                    <span className="text-muted-foreground ml-2">{resource.cost}</span>
                  </div>
                  {resource.subjects && resource.subjects.length > 0 && (
                    <div>
                      <span className="font-medium text-foreground">Subjects:</span>
                      <span className="text-muted-foreground ml-2">
                        {resource.subjects.join(', ')}
                      </span>
                    </div>
                  )}
                </div>
                <Button
                  asChild
                  className="mt-4 bg-primary hover:bg-secondary"
                >
                  <a href={resource.url} target="_blank" rel="noopener noreferrer">
                    Visit Resource
                  </a>
                </Button>
              </div>
            </div>
          </Card>
        ))
      )}
    </div>
  );
}
